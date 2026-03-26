// auth.ts — Firebase JWT verification middleware for Fastify

import type { FastifyRequest, FastifyReply } from 'fastify'
import { auth } from '../services/firebase'

// Extend FastifyRequest to carry userId after verification
declare module 'fastify' {
  interface FastifyRequest {
    userId: string
    userEmail?: string
  }
}

export async function verifyToken(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const authHeader = request.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    reply.code(401).send({ success: false, error: 'Missing or invalid Authorization header' })
    return
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = await auth.verifyIdToken(token)
    request.userId    = decoded.uid
    request.userEmail = decoded.email
  } catch (err) {
    reply.code(401).send({ success: false, error: 'Invalid or expired token' })
  }
}
