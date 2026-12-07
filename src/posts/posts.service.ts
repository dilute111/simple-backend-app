import { prisma } from "../db.js";
import type { CreatePostInput } from "./posts.schema.js";

export function listPosts() {
  return prisma.post.findMany({
    orderBy: { id: "asc" },
  });
}

export function findPost(id: number) {
  return prisma.post.findUnique({
    where: { id },
  });
}

export function createPost(input: CreatePostInput) {
  return prisma.post.create({
    data: input,
  });
}

export function updatePost(id: number, input: CreatePostInput) {
  return prisma.post.update({
    where: { id },
    data: input,
  });
}

export function deletePost(id: number) {
  return prisma.post.delete({
    where: { id },
  });
}
