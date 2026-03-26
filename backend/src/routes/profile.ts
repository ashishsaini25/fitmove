// profile.ts — User profile routes

import type { FastifyInstance } from 'fastify'
import { verifyToken } from '../middleware/auth'
import { collections } from '../services/firebase'
import type { UserProfile, UpdateProfileDTO } from '../types'

export async function profileRoutes(fastify: FastifyInstance) {

  // GET /profile — fetch current user's profile
  fastify.get('/profile', { preHandler: verifyToken }, async (req, reply) => {
    const doc = await collections.users.doc(req.userId).get()

    if (!doc.exists) {
      // Auto-create profile on first fetch
      const newProfile: UserProfile = {
        userId: req.userId,
        displayName: req.userEmail?.split('@')[0] ?? 'Athlete',
        email: req.userEmail,
        preferredDistanceUnit: 'km',
        preferredWeightUnit: 'kg',
        weeklyActiveMinutesGoal: 150,
        defaultRestTimerSeconds: 90,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      await collections.users.doc(req.userId).set(newProfile)
      return reply.send({ success: true, data: newProfile })
    }

    return reply.send({ success: true, data: doc.data() as UserProfile })
  })

  // PUT /profile — update profile fields
  fastify.put<{ Body: UpdateProfileDTO }>(
    '/profile',
    { preHandler: verifyToken },
    async (req, reply) => {
      const allowed: (keyof UpdateProfileDTO)[] = [
        'displayName', 'preferredDistanceUnit', 'preferredWeightUnit',
        'weeklyActiveMinutesGoal', 'defaultRestTimerSeconds', 'photoUrl',
      ]

      const update: Record<string, unknown> = { updatedAt: new Date().toISOString() }
      for (const key of allowed) {
        if (req.body[key] !== undefined) update[key] = req.body[key]
      }

      await collections.users.doc(req.userId).update(update)
      const updated = await collections.users.doc(req.userId).get()
      return reply.send({ success: true, data: updated.data() })
    }
  )
}
