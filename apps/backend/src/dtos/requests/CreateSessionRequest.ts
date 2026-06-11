import { z } from 'zod'

export const CreateSessionRequest = z.object({
  title: z.string().min(6, "Title must have at least 6 characters")
})

export type CreateSessionRequestType = z.infer<typeof CreateSessionRequest>