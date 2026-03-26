// coach.ts — AI Coach proxy route (Gemini key lives here, never on device)

import type { FastifyInstance } from 'fastify'
import { verifyToken } from '../middleware/auth'
import { collections } from '../services/firebase'
import { chatWithCoach } from '../services/gemini'
import type { CoachChatRequest, WorkoutSession } from '../types'

export async function coachRoutes(fastify: FastifyInstance) {

  // POST /coach/chat
  // Body: { messages: ChatMessage[], workoutContext?: string }
  // Returns: { reply: string, model: string }
  fastify.post<{ Body: CoachChatRequest }>(
    '/coach/chat',
    { preHandler: verifyToken },
    async (req, reply) => {
      const { messages, workoutContext: clientContext } = req.body

      if (!messages || messages.length === 0) {
        return reply.code(400).send({ success: false, error: 'messages array is required' })
      }

      // If client didn't send context, build it server-side from Firestore
      let context = clientContext
      if (!context) {
        context = await buildWorkoutContext(req.userId)
      }

      try {
        const aiReply = await chatWithCoach(messages, context)
        return reply.send({
          success: true,
          data: { reply: aiReply, model: 'gemini-2.5-flash' },
        })
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'AI service error'
        fastify.log.error({ err }, 'Gemini API error')
        return reply.code(502).send({ success: false, error: message })
      }
    }
  )
}

// Build a text summary of the user's recent workouts from Firestore
async function buildWorkoutContext(userId: string): Promise<string> {
  const snapshot = await collections.workouts
    .where('userId', '==', userId)
    .orderBy('startDate', 'desc')
    .limit(10)
    .get()

  if (snapshot.empty) {
    return 'The user has not logged any workouts yet.'
  }

  const workouts = snapshot.docs.map(d => d.data() as WorkoutSession)

  const lines: string[] = ['Recent workouts (latest first):']
  for (const w of workouts) {
    const parts: string[] = [w.activityType, w.startDate.split('T')[0]]
    parts.push(`${Math.round(w.durationSeconds / 60)} min`)
    if (w.distanceMeters)  parts.push(`${(w.distanceMeters / 1000).toFixed(2)} km`)
    if (w.caloriesKcal)    parts.push(`${Math.round(w.caloriesKcal)} kcal`)
    if (w.totalVolumeKg)   parts.push(`${Math.round(w.totalVolumeKg)} kg volume`)
    lines.push('• ' + parts.join(' | '))
  }

  const allSnapshot = await collections.workouts.where('userId', '==', userId).get()
  lines.push(`\nLifetime: ${allSnapshot.size} workouts`)

  return lines.join('\n')
}
