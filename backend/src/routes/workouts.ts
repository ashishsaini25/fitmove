// workouts.ts — Workout CRUD routes

import type { FastifyInstance } from 'fastify'
import { verifyToken } from '../middleware/auth'
import { collections } from '../services/firebase'
import type { WorkoutSession, CreateWorkoutDTO, UpdateWorkoutDTO } from '../types'
import { randomUUID } from 'crypto'

export async function workoutRoutes(fastify: FastifyInstance) {

  // GET /workouts — list all workouts for current user (latest first)
  fastify.get('/workouts', { preHandler: verifyToken }, async (req, reply) => {
    const snapshot = await collections.workouts
      .where('userId', '==', req.userId)
      .orderBy('startDate', 'desc')
      .limit(100)
      .get()

    const workouts = snapshot.docs.map(d => d.data() as WorkoutSession)
    return reply.send({ success: true, data: workouts })
  })

  // GET /workouts/:id — single workout
  fastify.get<{ Params: { id: string } }>(
    '/workouts/:id',
    { preHandler: verifyToken },
    async (req, reply) => {
      const doc = await collections.workouts.doc(req.params.id).get()

      if (!doc.exists) {
        return reply.code(404).send({ success: false, error: 'Workout not found' })
      }

      const workout = doc.data() as WorkoutSession
      if (workout.userId !== req.userId) {
        return reply.code(403).send({ success: false, error: 'Forbidden' })
      }

      return reply.send({ success: true, data: workout })
    }
  )

  // POST /workouts — create a new workout
  fastify.post<{ Body: CreateWorkoutDTO }>(
    '/workouts',
    { preHandler: verifyToken },
    async (req, reply) => {
      const id = randomUUID()
      const now = new Date().toISOString()

      const workout: WorkoutSession = {
        ...req.body,
        id,
        userId: req.userId,
        createdAt: now,
        updatedAt: now,
      }

      await collections.workouts.doc(id).set(workout)
      return reply.code(201).send({ success: true, data: workout })
    }
  )

  // PUT /workouts/:id — update a workout (e.g. add notes after the fact)
  fastify.put<{ Params: { id: string }; Body: UpdateWorkoutDTO }>(
    '/workouts/:id',
    { preHandler: verifyToken },
    async (req, reply) => {
      const doc = await collections.workouts.doc(req.params.id).get()

      if (!doc.exists) {
        return reply.code(404).send({ success: false, error: 'Workout not found' })
      }

      const existing = doc.data() as WorkoutSession
      if (existing.userId !== req.userId) {
        return reply.code(403).send({ success: false, error: 'Forbidden' })
      }

      const update = { ...req.body, updatedAt: new Date().toISOString() }
      await collections.workouts.doc(req.params.id).update(update)

      const updated = await collections.workouts.doc(req.params.id).get()
      return reply.send({ success: true, data: updated.data() })
    }
  )

  // DELETE /workouts/:id — delete a workout
  fastify.delete<{ Params: { id: string } }>(
    '/workouts/:id',
    { preHandler: verifyToken },
    async (req, reply) => {
      const doc = await collections.workouts.doc(req.params.id).get()

      if (!doc.exists) {
        return reply.code(404).send({ success: false, error: 'Workout not found' })
      }

      const workout = doc.data() as WorkoutSession
      if (workout.userId !== req.userId) {
        return reply.code(403).send({ success: false, error: 'Forbidden' })
      }

      await collections.workouts.doc(req.params.id).delete()
      return reply.send({ success: true, data: { deleted: req.params.id } })
    }
  )

  // GET /workouts/stats/summary — aggregated stats for dashboard
  fastify.get('/workouts/stats/summary', { preHandler: verifyToken }, async (req, reply) => {
    const snapshot = await collections.workouts
      .where('userId', '==', req.userId)
      .get()

    const workouts = snapshot.docs.map(d => d.data() as WorkoutSession)

    const summary = {
      totalWorkouts:   workouts.length,
      totalDistanceM:  workouts.reduce((s, w) => s + (w.distanceMeters ?? 0), 0),
      totalDurationS:  workouts.reduce((s, w) => s + w.durationSeconds, 0),
      totalCalories:   workouts.reduce((s, w) => s + (w.caloriesKcal ?? 0), 0),
      totalVolumeKg:   workouts.reduce((s, w) => s + (w.totalVolumeKg ?? 0), 0),
      byActivity: workouts.reduce((acc, w) => {
        acc[w.activityType] = (acc[w.activityType] ?? 0) + 1
        return acc
      }, {} as Record<string, number>),
    }

    return reply.send({ success: true, data: summary })
  })
}
