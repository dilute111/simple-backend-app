import { getPrisma } from "../db.js";
import type { CreatePostInput } from "./create-post.js";

export function listPosts() {
  return getPrisma().post.findMany({
    orderBy: { id: "asc" },
  });
}

export function createPost(input: CreatePostInput) {
  return getPrisma().post.create({
    data: input,
  });
}
