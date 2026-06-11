import type { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { sendSuccess } from "../common/app-error.js";
import { RegisterRequest } from "../dtos/requests/RegisterRequest.js";
import { LoginRequest } from "../dtos/requests/LoginRequest.js";

export class AuthController {
  async register (req: Request, res: Response, next: NextFunction) {
    try {
      const valiData = RegisterRequest.parse(req.body)
      const data = await authService.register(valiData)
      return sendSuccess(res, 201, data, "Account registered successfully")
    } catch (error) {
      next(error)
    }
  }

  async login (req: Request, res: Response, next: NextFunction) {
    try {
      const valiData = LoginRequest.parse(req.body)
      const data = await authService.login(valiData)
      return sendSuccess(res, 200, data, "Login successfully")
    } catch (error) {
      next(error)
    }
  }
}

export const authController = new AuthController()