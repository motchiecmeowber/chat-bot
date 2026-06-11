import type { NextFunction, Request, Response } from "express";
import { chatService } from "../services/chat.service.js";
import { ChatRequest } from "../dtos/requests/ChatRequest.js";
import { sendSuccess } from "../common/app-error.js";

export class ChatController {
  async sendMessage(req: Request, res: Response, next: NextFunction) {
    try {
      const validData = ChatRequest.parse(req.body)
      const userId = req.userId!
      const reply = await chatService.sendMessage(userId, validData)
      return sendSuccess(res, 200, reply)
    } catch (error) {
      next(error)
    }
  }
}

export const chatController = new ChatController()