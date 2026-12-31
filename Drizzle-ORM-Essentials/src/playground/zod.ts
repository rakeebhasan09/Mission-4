import { z } from "zod";

const nameSchema = z.string();

const result = nameSchema.safeParse(5698);

console.log(result.error);
