import express, { type Request, type Response } from "express";
export const app = express();

app.use(express.json());
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.post("/sum", (req: Request, res: Response) => {
  const { a, b } = req.body;
  const result = a + b;
  res.json({ result });
});
