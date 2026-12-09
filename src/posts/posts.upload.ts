import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import type { Readable } from "node:stream";
import Busboy from "busboy";
import type { NextFunction, Request, Response } from "express";

const pictureExtensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const maxPictureBytes = 5 * 1024 * 1024;

declare global {
  namespace Express {
    interface Request {
      file?: {
        filename: string;
      };
    }
  }
}

export function uploadPicture(req: Request, res: Response, next: NextFunction) {
  if (!req.is("multipart")) {
    next();
    return;
  }

  const fields: Record<string, string> = {};
  let savedFilename = "";
  let pending = 0;
  let closed = false;
  let answered = false;
  let problem: "size" | "type" | Error | null = null;

  const parser = Busboy({
    headers: req.headers,
    limits: { fileSize: maxPictureBytes + 1 },
  });

  function answer() {
    if (answered || !closed || pending > 0) {
      return;
    }

    answered = true;

    if (problem === "size") {
      res.status(400).json({ error: "Картинка больше 5 МБ" });
      return;
    }

    if (problem === "type") {
      res.status(400).json({ error: "Нужна картинка jpeg, png или webp" });
      return;
    }

    if (problem) {
      next(problem);
      return;
    }

    req.body = fields;

    if (savedFilename) {
      req.file = { filename: savedFilename };
    }

    next();
  }

  function readAsText(name: string, stream: Readable) {
    const chunks: Buffer[] = [];
    pending += 1;

    stream.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });
    stream.on("end", () => {
      fields[name] = Buffer.concat(chunks).toString("utf8");
      pending -= 1;
      answer();
    });
    stream.on("error", (error: Error) => {
      problem = error;
      pending -= 1;
      answer();
    });
  }

  parser.on(
    "file",
    (
      name: string,
      stream: Readable,
      info: { filename?: string; mimeType: string },
    ) => {
      const key = name.trim();
      const extension = pictureExtensions[info.mimeType];

      if (key !== "picture" || !info.filename) {
        readAsText(key, stream);
        return;
      }

      if (!extension) {
        problem = "type";
        stream.resume();
        return;
      }

      const filename = `${randomUUID()}${extension}`;
      const filePath = path.join("uploads", filename);
      pending += 1;

      mkdir("uploads", { recursive: true })
        .then(() => {
          const output = createWriteStream(filePath);
          let tooBig = false;
          let settled = false;

          function settle() {
            if (settled) {
              return;
            }

            settled = true;
            pending -= 1;
            answer();
          }

          stream.addListener("limit", () => {
            tooBig = true;
            problem = "size";
          });
          stream.pipe(output);
          output.on("finish", () => {
            if (tooBig) {
              unlink(filePath).finally(settle);
              return;
            }

            savedFilename = filename;
            settle();
          });
          output.on("error", (error: Error) => {
            problem = error;
            settle();
          });
        })
        .catch((error: unknown) => {
          problem =
            error instanceof Error
              ? error
              : new Error("Не удалось сохранить картинку");
          stream.resume();
          pending -= 1;
          answer();
        });
    },
  );

  parser.on("field", (name: string, value: string) => {
    fields[name.trim()] = value;
  });

  parser.on("error", (error: unknown) => {
    problem =
      error instanceof Error ? error : new Error("Не удалось прочитать форму");
    closed = true;
    answer();
  });

  parser.on("close", () => {
    closed = true;
    answer();
  });

  req.pipe(parser);
}
