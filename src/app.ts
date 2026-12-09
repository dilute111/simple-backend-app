import express from "express";
import { dbRouter } from "./routes/db.js";
import { homeRouter } from "./routes/home.js";
import { postsRouter } from "./posts/posts.routes.js";

export const app = express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/", homeRouter);
app.use("/db", dbRouter);
app.use("/posts", postsRouter);
