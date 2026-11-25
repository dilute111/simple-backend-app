import { Router } from "express";
import { checkDatabase } from "../db.js";

export const dbRouter = Router();

dbRouter.get("/", async (_req, res) => {
  await checkDatabase();
  res.json({ db: "up" });
});
