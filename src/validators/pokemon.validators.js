import { z } from "zod";

const page = z.coerce.number().int().min(1).max(100000).optional().default(1);
const limit = z.coerce.number().int().min(1).max(100).optional().default(20);

const pokemonType = z
    .string()
    .trim()
    .min(1)
    .max(30)
    .regex(/^[\p{L} '-]+$/u, "Invalid type format");

export const listQuerySchema = z
    .object({ page, limit })
    .strict();

export const typeQuerySchema = z
    .object({ page, limit, type: pokemonType })
    .strict();

export const idParamSchema = z
    .object({ id: z.coerce.number().int().positive() })
    .strict();
