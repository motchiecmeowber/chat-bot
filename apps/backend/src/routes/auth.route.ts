import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";

const userRouter: Router = Router()

userRouter.post("/auth/register", authController.register)
userRouter.post("/auth/login", authController.login)

export { userRouter }