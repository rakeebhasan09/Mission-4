import { createUserSchema } from "../modules/user/user.validation";

const result = createUserSchema.safeParse({
	name: "Rakeeb Hasan",
	age: 26,
	email: "rakeebhasan@gmail.com",
	role: "admin",
});

console.log(result);
