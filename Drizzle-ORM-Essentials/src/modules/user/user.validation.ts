import { z } from "zod";

export const createUserSchema = z.object({
    name: z
        .string({ error: "name must be text, 1-255 characters" })
        .trim()
        .min(1, { error: "name must be greater than 1 character" })
        .max(255, { error: "name must be less than 255 characters" }),
    age: z
        .int({ error: "age must be a whole number" })
        .min(0, { error: "age must be greater than 0" }),
    email: z
        .email({ error: "email is not valid." })
        .max(255, { error: "email is not valid." })
        .toLowerCase(),
});


export type CreateUserInputType = z.infer<typeof createUserSchema>;