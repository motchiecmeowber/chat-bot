import { z } from 'zod'

export const RegisterRequest = z.object({
  email: z.email("Email invalid"),
  name: z.string().min(1, "Name needs at least 1 character"),
  password: z.string().min(8, "Password needs at least 8 characters")
})

export type RegisterRequestType = z.infer<typeof RegisterRequest>