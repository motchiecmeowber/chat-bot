import { geminiModel } from "../config/gemini.js"
import { prisma } from "../config/prisma.js"
import type { ChatRequestType } from "../dtos/requests/ChatRequest.js"
import { sessionService } from "./session.service.js"

export class ChatService {
  async sendMessage(userId: string, data: ChatRequestType) {
    const session = await sessionService.getSessionById(userId, data.sessionId)

    //
    const history = session.messages.map(msg => ({
      role: msg.role === 'USER' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }))

    // 
    const chat = geminiModel.startChat({ history })
    const result = await chat.sendMessage(data.message)
    const botReply = result.response.text()

    await prisma.message.createMany({
      data: [
        {
          sessionId: data.sessionId,
          content: data.message,
          role: 'USER'
        },
        {
          sessionId: data.sessionId,
          content: botReply,
          role: 'MODEL'
        }
      ]
    })

    return botReply
  }
}

export const chatService = new ChatService()