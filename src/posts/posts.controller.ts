import type { Request, Response } from "express";
import type { CreatePostBody, CreatePostInput } from "./posts.schema.js";
import {
  createPost,
  deletePost,
  findPost,
  likePost,
  listPosts,
  unlikePost,
  updatePost,
} from "./posts.service.js";

type PostIdRoute = Request<{ id: string }>;

export const postsController = {

  async list(_req: Request, res: Response) {
    const posts = await listPosts();
    res.json(posts);
  },

  async getOne(id: number, _req: PostIdRoute, res: Response) {
    const post = await findPost(id);

    if (!post) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    res.status(200).json(post);
  },

  async create(input: CreatePostBody, req: Request, res: Response) {
    if (!req.file) {
      res.status(400).json({ error: "Нужна картинка picture" });
      return;
    }

    const post = await createPost({
      ...input,
      picture: req.file.filename,
    });
    res.status(201).json(post);
  },

  async update(
    input: CreatePostInput,
    id: number,
    _req: PostIdRoute,
    res: Response,
  ) {
    const existing = await findPost(id);

    if (!existing) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    const post = await updatePost(id, input);
    res.status(200).json(post);
  },

  async remove(id: number, _req: PostIdRoute, res: Response) {
    const existing = await findPost(id);

    if (!existing) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    const post = await deletePost(id);
    res.status(200).json(post);
  },

  async like(id: number, _req: PostIdRoute, res: Response) {
    const existing = await findPost(id);

    if (!existing) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    const post = await likePost(id);
    res.status(200).json(post);
  },

  async unlike(id: number, _req: PostIdRoute, res: Response) {
    const post = await unlikePost(id);

    if (!post) {
      res.status(404).json({ error: "Пост не найден" });
      return;
    }

    res.status(200).json(post);
  },
};
