import * as z from "zod";

export const createPostSchema = z.object({
  author: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  picture: z.string().min(1),
});

export const postIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number);

export type CreatePostInput = z.infer<typeof createPostSchema>;
