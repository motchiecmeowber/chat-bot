import express, { type Application } from "express";
import cors from "cors";
import { createServer } from "node:http";

import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";

import { userRouter } from "./routes/auth.route.js";
import { sessionRouter } from "./routes/session.route.js";
import { chatRouter } from "./routes/chat.route.js";

const app: Application = express();
const server = createServer(app);

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
    ],
    credentials: true,
  })
);

app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(500).json({ status: "error", database: "disconnected", details: String(error) });
  }
});

app.use("/api", userRouter);
app.use("/api", sessionRouter);
app.use("/api", chatRouter);

app.use(notFoundHandler);
app.use(errorHandler);

server.listen(env.PORT, () => {
  console.log(`Server is running on http://localhost:${env.PORT}`);
});