import { z } from "zod";

export const successResponseSchema = <T extends z.ZodType>(
  dataSchema: T
) =>
  z.object({
    success: z.literal(true),
    message: z.string(),
    data: dataSchema,
  });

export const errorResponseSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  error: z.object({
    code: z.string(),
    details: z.unknown().optional(),
  }),
});

export const apiResponseSchema = <T extends z.ZodType>(
  dataSchema: T
) =>
  z.discriminatedUnion("success", [
    successResponseSchema(dataSchema),
    errorResponseSchema,
  ]);