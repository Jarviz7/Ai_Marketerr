import { z } from "zod";

export const generateCreativeSchema = z.object({
  prompt: z.string().min(1).max(500),
  count: z.coerce.number().min(1).max(3).default(3),
});

export type GenerateCreativeRequest = z.infer<typeof generateCreativeSchema>;

export interface Creative {
  id: string;
  imageUrl: string;
}
