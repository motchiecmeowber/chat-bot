import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const envSchema = z.object({
  PORT: z.string().default("5000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  DATABASE_URL: z.url({ message: "DATABASE_URL needs to be valid"}),

  JWT_ACCESS_SECRET: z.string().min(10, { message: "JWT_ACCESS_SECRET needs at least 10 character" }),
  JWT_REFRESH_SECRET: z.string().min(10, { message: "JWT_REFRESH_SECRET needs at least 10 character" }),

  GEMINI_API_KEY: z.string().min(1, { message: "GEMINI_API_KEY is required" })
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  console.error("Error env config")
  console.error(JSON.stringify(z.treeifyError(_env.error), null, 2))
  process.exit()
}

export const env = _env.data
export type Env = z.infer<typeof envSchema>