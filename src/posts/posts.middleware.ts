import type { Request, Response } from "express";
import {
  createPostSchema,
  postIdSchema,
  updatePostSchema,
  type CreatePostBody,
  type CreatePostInput,
} from "./posts.schema.js";

type PostIdRoute = Request<{ id: string }>;

type CreateHandler = (
  input: CreatePostBody,
  req: Request,
  res: Response,
) => Promise<void> | void;

type UpdateHandler = (
  input: CreatePostInput,
  id: number,
  req: PostIdRoute,
  res: Response,
) => Promise<void> | void;

type IdHandler = (
  id: number,
  req: PostIdRoute,
  res: Response,
) => Promise<void> | void;

export function withPostBody(handler: CreateHandler) {
  return async (req: Request, res: Response) => {
    const parsed = createPostSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        error: "Нужны author, title и content",
      });
      return;
    }

    await handler(parsed.data, req, res);
  };
}

export function withPostId(handler: IdHandler) {
  return async (req: PostIdRoute, res: Response) => {
    const id = postIdSchema.safeParse(req.params.id);

    if (!id.success) {
      res.status(400).json({ error: "Нужен числовой id" });
      return;
    }

    await handler(id.data, req, res);
  };
}

export function withPostUpdate(handler: UpdateHandler) {
  return async (req: PostIdRoute, res: Response) => {
    const parsed = updatePostSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        error: "Нужны author, title, content и picture",
      });
      return;
    }

    const id = postIdSchema.safeParse(req.params.id);

    if (!id.success) {
      res.status(400).json({ error: "Нужен числовой id" });
      return;
    }

    await handler(parsed.data, id.data, req, res);
  };
}
