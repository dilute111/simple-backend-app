import { Router } from "express";
import {
  withPostBody,
  withPostId,
  withPostUpdate,
} from "./posts.middleware.js";
import { uploadPicture } from "./posts.upload.js";
import { postsController } from "./posts.controller.js";

export const postsRouter = Router();

postsRouter.get("/", postsController.list);
postsRouter.get("/:id", withPostId(postsController.getOne));
postsRouter.post("/", uploadPicture, withPostBody(postsController.create));
postsRouter.put("/:id", withPostUpdate(postsController.update));
postsRouter.delete("/:id", withPostId(postsController.remove));
postsRouter.post("/:id/like", withPostId(postsController.like));
postsRouter.delete("/:id/like", withPostId(postsController.unlike));
