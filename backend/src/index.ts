import express, { type Request, type Response } from "express";
import { sumInputSchema } from "./schemas/sumInputSchema.js";
import { prisma } from "./lib/prisma.js";
import { mulInputSchema } from "./schemas/mulInputSchema.js";
export const app = express();

app.use(express.json());
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.post("/sum", async (req: Request, res: Response) => {
  if (!req.body.a || !req.body.b) {
    return res
      .status(411)
      .json({ message: "Please provide both a and b in the request body" });
  }
  const parsedResponse = sumInputSchema.safeParse(req.body);
  if (!parsedResponse.success) {
    return res.status(400).json({ error: "Invalid inputs" });
  }
  const { a, b } = parsedResponse.data;
  const result = a + b;
  const resp = await prisma.sum.create({
    data: {
      a,
      b,
      result,
    },
  });
  return res.status(200).json({ ans: resp.result, id: resp.id });
});

app.post("/mul", async (req: Request, res: Response) => {
  if (!req.body.a || !req.body.b) {
    return res
      .status(411)
      .json({ message: "Please provide both a and b in the request body" });
  }
  const parsedResponse = mulInputSchema.safeParse(req.body);
  if (!parsedResponse.success) {
    return res.status(400).json({ error: "Invalid inputs" });
  }
  const { a, b } = parsedResponse.data;
  const result = a * b;
  const resp = await prisma.mul.create({
    data: {
      a,
      b,
      result,
    },
  });
  return res.status(200).json({ ans: resp.result, id: resp.id });
});
