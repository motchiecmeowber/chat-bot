import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { prisma } from '../config/prisma.js'
import { env } from '../config/env.js'
import { HttpError } from '../common/app-error.js'

import type { RegisterRequestType } from '../dtos/requests/RegisterRequest.js'
import type { LoginRequestType } from '../dtos/requests/LoginRequest.js'

export class AuthService {
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        createdAt: true
      }
    })
  }

  async createAccount(data: {
    email: string,
    name: string,
    password: string
  }) {
    return prisma.user.create({
      data: { ...data },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true
      }
    })
  }

  async register(data: RegisterRequestType) {
    const existingEmail = await this.findUserByEmail(data.email)
    if (existingEmail) throw new HttpError(400, "Email has already exist")

    const hashedPassword = await bcrypt.hash(data.password, 10)
    const user = await this.createAccount({
      email: data.email,
      name: data.name,
      password: hashedPassword
    })

    return {
      userId: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt
    }
  }

  async login(data: LoginRequestType) {
    const user = await this.findUserByEmail(data.email)
    if (!user) throw new HttpError(400, "Email or password incorrect")
    
    // OAuth
    if (!user.password) throw new HttpError(400, "This account registed via Google.\nHave to login via Google.")

    // Check password
    const isPasswordValid = await bcrypt.compare(data.password, user.password)
    if (!isPasswordValid) throw new HttpError(400, "Email or password incorrect")

    // JWT token
    const token = jwt.sign(
      { userId: user.id }, env.JWT_ACCESS_SECRET, { expiresIn: '7d' }
    )

    return {
      user: {
        userId: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      },
      token
    }
  }
}

export const authService = new AuthService