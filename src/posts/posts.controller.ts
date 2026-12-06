import type { Request, Response } from "express";
import { readCreatePost } from "./create-post.js";
import {
  createPost,
  deletePost,
  findPost,
  listPosts,
  updatePost,
} from "./posts.service.js";

type PostIdRoute = Request<{ id: string }>;

function readPostId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) {
    return null;
  }

  return Number(value);
}

export const postsController = {

  async list(_req: Request, res: Response) {
    const posts = await listPosts();
    res.json(posts);
  },

  async getOne(req: PostIdRoute, res: Response) {
    const id = readPostId(req.params.id);

    if (id === null) {
      res.status(400).json({ error: "Нужен числовой id" });
      return;
    }

    const post = await findPost(id);

    if (!post) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    res.status(200).json(post);
  },

  async create(req: Request, res: Response) {
    const input = readCreatePost(req.body);

    if (!input) {
      res.status(400).json({
        error: "Нужны author, title, content и picture",
      });
      return;
    }

    const post = await createPost(input);
    res.status(201).json(post);
  },

  async update(req: PostIdRoute, res: Response) {
    const id = readPostId(req.params.id);

    if (id === null) {
      res.status(400).json({ error: "Нужен числовой id" });
      return;
    }

    const input = readCreatePost(req.body);

    if (!input) {
      res.status(400).json({
        error: "Нужны author, title, content и picture",
      });
      return;
    }

    const existing = await findPost(id);

    if (!existing) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    const post = await updatePost(id, input);
    res.status(200).json(post);
  },

  async remove(req: PostIdRoute, res: Response) {
    const id = readPostId(req.params.id);

    if (id === null) {
      res.status(400).json({ error: "Нужен числовой id" });
      return;
    }

    const existing = await findPost(id);

    if (!existing) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    const post = await deletePost(id);
    res.status(200).json(post);
  },
};
