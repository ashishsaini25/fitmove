// ─── Shared TypeScript types ───────────────────────────────────────────────

export type ActivityType = 'walk' | 'run' | 'cycle' | 'gym' | 'yoga' | 'swim'

// ── Workout ────────────────────────────────────────────────────────────────

export interface RoutePoint {
  latitude: number
  longitude: number
  altitude?: number
  timestamp: string   // ISO string
}

export interface WorkoutSession {
  id: string
  userId: string
  activityType: ActivityType
  startDate: string         // ISO string
  endDate: string           // ISO string
  durationSeconds: number
  distanceMeters?: number
  caloriesKcal?: number
  averagePaceSecPerKm?: number
  elevationGainMeters?: number
  totalVolumeKg?: number
  notes?: string
  routePoints?: RoutePoint[]
  createdAt: string
  updatedAt: string
}

export type CreateWorkoutDTO = Omit<WorkoutSession, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
export type UpdateWorkoutDTO = Partial<CreateWorkoutDTO>

// ── User Profile ───────────────────────────────────────────────────────────

export interface UserProfile {
  userId: string
  displayName: string
  email?: string
  photoUrl?: string
  preferredDistanceUnit: 'km' | 'miles'
  preferredWeightUnit: 'kg' | 'lbs'
  weeklyActiveMinutesGoal: number
  defaultRestTimerSeconds: number
  createdAt: string
  updatedAt: string
}

export type UpdateProfileDTO = Partial<Omit<UserProfile, 'userId' | 'createdAt' | 'updatedAt'>>

// ── AI Coach ───────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface CoachChatRequest {
  messages: ChatMessage[]       // conversation history
  workoutContext?: string       // optional summary from client
}

export interface CoachChatResponse {
  reply: string
  model: string
}

// ── API Response wrapper ───────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export type FastifyRequest = import('fastify').FastifyRequest
export type FastifyReply   = import('fastify').FastifyReply
