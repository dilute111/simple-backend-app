import { prisma } from "../db.js";
import type { CreatePostInput } from "./create-post.js";

export function listPosts() {
  return prisma.post.findMany({
    orderBy: { id: "asc" },
  });
}

export function createPost(input: CreatePostInput) {
  return prisma.post.create({
    data: input,
  });
}
