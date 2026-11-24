import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.post("/", (_req, res) => {
  console.log(_req.body)
  res.status(200).json("Сервер работает123");
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
