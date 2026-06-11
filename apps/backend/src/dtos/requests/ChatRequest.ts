import { z } from 'zod'

export const ChatRequest = z.object({
    message: z.string().trim().min(1, "Message cannot be empty"),
    sessionId: z.string().min(1, "Session ID is required")
})

export type ChatRequestType = z.infer<typeof ChatRequest>