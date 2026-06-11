import { HttpError } from "../common/app-error.js";
import { prisma } from "../config/prisma.js";
import type { CreateSessionRequestType } from "../dtos/requests/CreateSessionRequest.js";

export class SessionService {
  async createSession(userId: string, data: CreateSessionRequestType) {
    return prisma.session.create({
      data: {
        userId,
        ...data
      }
    })
  }

  async getSessions(userId: string) {
    return prisma.session.findMany({
      where: { userId }
    })
  }

  async getSessionById(userId: string, sessionId: string) {
    const existing = await prisma.session.findFirst({
      where: { 
        id: sessionId,
        userId: userId
      },
      include: {
        messages: {
          orderBy: { createdAt: "asc" }
        }
      }
    })
    if (!existing) {
      throw new HttpError(404, "Session not found")
    }

    return existing
  }

  async deleteSession(userId: string, sessionId: string) {
    const existing = await prisma.session.findFirst({
      where: { 
        id: sessionId,
        userId: userId
      }
    })
    if (!existing) {
      throw new HttpError(404, "Session not found")
    }

    return prisma.session.delete({
      where: {
        id: sessionId
      }
    })
  }
}

export const sessionService = new SessionService()