import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { chatController } from "../controllers/chat.controller.js";

const chatRouter: Router = Router()

chatRouter.post("/chat", authMiddleware, chatController.sendMessage)

export { chatRouter }