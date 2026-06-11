import type { NextFunction, Request, Response } from "express";
import { CreateSessionRequest } from "../dtos/requests/CreateSessionRequest.js";
import { sessionService } from "../services/session.service.js";
import { sendSuccess } from "../common/app-error.js";

export class SessionController {
  async createSession(req: Request, res: Response, next: NextFunction) {
    try {
      const validData = CreateSessionRequest.parse(req.body)
      const userId = req.userId!
      const data = await sessionService.createSession(userId, validData)
      return sendSuccess(res, 201, data, "Session created successfully")
    } catch (error) {
      next(error)
    }
  }

  async getSessions(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.userId!
      const data = await sessionService.getSessions(userId)
      return sendSuccess(res, 200, data)
    } catch (error) {
      next(error)
    }
  }

  async getSessionDetail(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.userId!
      const id = req.params.id as string
      const data = await sessionService.getSessionById(userId, id)
      return sendSuccess(res, 200, data)
    } catch (error) {
      next(error)
    }
  }

  async deleteSession(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const userId = req.userId!
      const data = await sessionService.deleteSession(userId, id)
      return sendSuccess(res, 200, data, "Session deleted successfully")
    } catch (error) {
      next(error)
    }
  }
}

export const sessionController = new SessionController()