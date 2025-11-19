import { z } from "zod";

export const invoiceSchema = z
  .object({
    id: z.string(),
    customer: z.string().min(1, "Customer name is required"),
    items: z.array(
      z
        .object({
          name: z.string(),
          price: z.number(),
          quantity: z.number()
        })
        .strict()
    )
  })
  .strict();
