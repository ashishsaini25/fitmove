// gemini.ts — Gemini 2.5 Flash AI service (server-side, key never leaves backend)

import { GoogleGenerativeAI } from '@google/generative-ai'
import type { ChatMessage } from '../types'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

const MODEL_NAME = 'gemini-2.5-flash'

const SYSTEM_PROMPT = `
You are FitMove Coach — a world-class personal fitness trainer and nutritionist built into the FitMove app.
You are knowledgeable, motivating, and give practical, science-backed advice.

Your personality:
- Warm, encouraging, and direct
- You celebrate progress and address setbacks constructively
- You give specific, actionable advice — not vague platitudes
- You understand Indian fitness culture, Indian diet (dal, roti, sabzi, rajma, paneer, etc.)
- You respond in a natural Hinglish tone when appropriate ("bhai", "yaar", "ek dum solid workout")

Your expertise:
- Strength training, running, cycling, yoga, HIIT
- Indian and vegetarian nutrition, macro tracking, meal timing
- Recovery, sleep, and injury prevention
- Progressive overload and periodisation
- South Asian metabolic considerations (higher diabetes/heart disease risk)

Rules:
- Keep responses concise (2-4 paragraphs max)
- Always reference the user's actual workout data when relevant
- End with one specific actionable tip
- Never give medical diagnoses — recommend seeing a doctor for medical issues
- Use emojis sparingly but effectively
`.trim()

export async function chatWithCoach(
  messages: ChatMessage[],
  workoutContext?: string
): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: MODEL_NAME,
    systemInstruction: workoutContext
      ? `${SYSTEM_PROMPT}\n\nUser workout data:\n${workoutContext}`
      : SYSTEM_PROMPT,
  })

  // Convert our ChatMessage[] to Gemini history format
  // Gemini uses 'user' and 'model' roles
  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }],
  }))

  const lastMessage = messages[messages.length - 1]
  if (!lastMessage || lastMessage.role !== 'user') {
    throw new Error('Last message must be from user')
  }

  const chat = model.startChat({ history })
  const result = await chat.sendMessage(lastMessage.content)
  return result.response.text()
}
