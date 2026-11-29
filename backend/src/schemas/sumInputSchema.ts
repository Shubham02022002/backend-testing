import { z } from "zod";

export const sumInputSchema = z.object({
  a: z.number(),
  b: z.number(),
});
