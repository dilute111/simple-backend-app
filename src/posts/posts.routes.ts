import { Router } from "express";
import { postsController } from "./posts.controller.js";

export const postsRouter = Router();

postsRouter.get("/", postsController.list);
postsRouter.get("/:id", postsController.getOne);
postsRouter.post("/", postsController.create);
postsRouter.put("/:id", postsController.update);
postsRouter.delete("/:id", postsController.remove);
