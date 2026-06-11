import { z } from 'zod'

export const LoginRequest = z.object({
  email: z.email("Email invalid"),
  password: z.string().min(8, "Password needs at least 8 characters")
})

export type LoginRequestType = z.infer<typeof LoginRequest>