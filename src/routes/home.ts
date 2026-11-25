import { Router } from "express";

export const homeRouter = Router();

homeRouter.get("/", (_req, res) => {
  res.json({ ok: true });
});

homeRouter.post("/", (req, res) => {
  console.log(req.body);
  res.status(200).json("Сервер работает123");
});
