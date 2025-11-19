import { z } from "zod";

export const itemSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    price: z
      .coerce
      .number()
      .positive("Price must be greater than 0"),
    quantity: z
      .coerce
      .number()
      .int("Quantity must be an integer")
      .positive("Quantity must be greater than 0")
  })
  .strict();
