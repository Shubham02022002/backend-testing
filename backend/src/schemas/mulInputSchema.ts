import { z } from "zod";

export const mulInputSchema = z.object({
  a: z.number(),
  b: z.number(),
});
