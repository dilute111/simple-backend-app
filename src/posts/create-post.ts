export type CreatePostInput = {
  author: string;
  title: string;
  content: string;
  picture: string;
};
// Проверка тела запроса
export function readCreatePost(body: unknown): CreatePostInput | null {
  if (typeof body !== "object" || body === null) {
    return null;
  }

  const { author, title, content, picture } = body as Record<string, unknown>;

  if (
    typeof author !== "string" ||
    typeof title !== "string" ||
    typeof content !== "string" ||
    typeof picture !== "string" ||
    author === "" ||
    title === "" ||
    content === "" ||
    picture === ""
  ) {
    return null;
  }

  return { author, title, content, picture };
}
