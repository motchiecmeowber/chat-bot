import type { NextFunction, Response } from "express";
import { HttpError } from "../common/app-error.js";
import { env } from "../config/env.js";
import jwt from 'jsonwebtoken'

export const authMiddleware = async (req: any, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) {
      throw new HttpError(401, "Missing access token")
    }

    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as {
      userId: string
    }

    req.userId = decoded.userId
    next()
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new HttpError(401, "Access token is expired")
    }

    if (error instanceof jwt.JsonWebTokenError) {
      throw new HttpError(401, "Access token invalid")
    }

    throw new HttpError(500, "Internal Server Error")
  }
}