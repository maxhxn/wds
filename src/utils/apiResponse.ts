import type { Response } from "express";
import { z } from "zod";
import {
  successResponseSchema,
  errorResponseSchema,
} from "./schemas/apiResponse.schema.js";

export function sendSuccess<T extends z.ZodType>(
  res: Response,
  schema: T,
  data: z.input<T>,
  message: string = "Success",
  statusCode: number = 200
) {
  const response = successResponseSchema(schema).parse({
    success: true,
    message,
    data,
  });

  return res.status(statusCode).json(response);
}

export function sendError(
  res: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: unknown
) {
  const response = errorResponseSchema.parse({
    success: false,
    message,
    error: {
      code,
      details,
    },
  });

  return res.status(statusCode).json(response);
}