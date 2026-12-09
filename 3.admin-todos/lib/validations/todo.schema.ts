import { z } from "zod";

export const paginationSchema = z.strictObject({
  take: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(1).max(100))
    .prefault("10"),

  skip: z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(0).max(10000))
    .prefault("0"),
});

export const createTodoSchema = z.strictObject({
  description: z
    .string()
    .trim()
    .min(1, "La descripción es requerida")
    .max(500, "La descripción no puede superar los 500 caracteres"),

  complete: z.boolean().default(false),
});

export const todoIdSchema = z.uuid();

export const updateTodoSchema = createTodoSchema.extend({
  complete: z.boolean(),
});
