import { z } from "zod";

export const nameValidator = z
	.string()
	.min(3, "Name must be at least 3 characters.")
	.max(50, "Name must be at most 50 characters.");

export const emailValidator = z.email("Invalid email");
export const imageValidator = z.string().nullable();

export const passwordValidator = z
	.string()
	.min(8, "Password must be at least 8 characters.")
	.max(100, "Password must be at most 100 characters.")
	.regex(/[a-z]/, "Password must contain at least one lowercase letter.")
	.regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
	.regex(/[0-9]/, "Password must contain at least one number.")
	.regex(/[~!@#$%^&*\/]/, "Password must contain at least one special character (~!@#$%^&*/).");

// File input validation

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];
export const singleFileSchema = z
	.union([z.instanceof(File), z.string()])
	.refine(
		(file) => {
			if (typeof file === "string") return true; // skip validation for existing URL/path
			return file.size <= MAX_FILE_SIZE;
		},
		{ message: "File size should not exceed 5MB" }
	)
	.refine(
		(file) => {
			if (typeof file === "string") return true;
			return ACCEPTED_MIME_TYPES.includes(file.type);
		},
		{ message: "Invalid file type. Allowed types: JPG, PNG, PDF" }
	)
	.nullable();
