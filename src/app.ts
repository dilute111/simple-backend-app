import express from "express";
import { dbRouter } from "./routes/db.js";
import { homeRouter } from "./routes/home.js";

export const app = express();

app.use(express.json());
app.use("/", homeRouter);
app.use("/db", dbRouter);
