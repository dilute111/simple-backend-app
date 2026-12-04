import { Router } from "express";
import { prisma } from "../db.js";

export const dbRouter = Router();

dbRouter.get("/", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ db: "up" });
});
