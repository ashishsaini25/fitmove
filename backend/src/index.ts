// index.ts — FitMove Backend entry point

import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import * as dotenv from 'dotenv'

import { profileRoutes } from './routes/profile'
import { workoutRoutes } from './routes/workouts'
import { coachRoutes }   from './routes/coach'

dotenv.config()

const PORT = parseInt(process.env.PORT ?? '8080', 10)
const ENV  = process.env.NODE_ENV ?? 'development'

const fastify = Fastify({
  logger: {
    level: ENV === 'production' ? 'info' : 'debug',
    ...(ENV !== 'production' && {
      transport: { target: 'pino-pretty', options: { colorize: true } },
    }),
  },
})

async function main() {
  // ── Security ──────────────────────────────────────────────────────────────
  await fastify.register(helmet)

  await fastify.register(cors, {
    origin: ENV === 'production'
      ? (process.env.ALLOWED_ORIGINS ?? '').split(',')
      : true,                      // allow all in dev
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })

  // Global rate limit — 100 req/min per IP
  await fastify.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
    errorResponseBuilder: () => ({
      success: false,
      error: 'Too many requests — please slow down',
    }),
  })

  // ── Health check (no auth) ────────────────────────────────────────────────
  fastify.get('/health', async () => ({
    status: 'ok',
    env: ENV,
    timestamp: new Date().toISOString(),
  }))

  // ── API routes ────────────────────────────────────────────────────────────
  await fastify.register(profileRoutes, { prefix: '/api/v1' })
  await fastify.register(workoutRoutes, { prefix: '/api/v1' })
  await fastify.register(coachRoutes,   { prefix: '/api/v1' })

  // ── Start ─────────────────────────────────────────────────────────────────
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' })
    fastify.log.info(`FitMove backend running on port ${PORT}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

main()
