import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { sessionController } from "../controllers/session.controller.js";

const sessionRouter: Router = Router()

sessionRouter.post("/sessions", authMiddleware, sessionController.createSession)
sessionRouter.get("/sessions", authMiddleware, sessionController.getSessions)
sessionRouter.get("/sessions/:id", authMiddleware, sessionController.getSessionDetail)
sessionRouter.delete("/sessions/:id", authMiddleware, sessionController.deleteSession)

export { sessionRouter }