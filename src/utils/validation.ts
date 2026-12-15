import { z } from "zod";
export function validateRequest<TSchema extends z.ZodType>(schema:TSchema,input:unknown) { return schema.safeParse(input); }
