import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/src/lib/prisma";
// import { sendEmail } from "@/src/lib/email";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { emailValidator, passwordValidator } from "@/src/lib/validators";

export const auth = betterAuth({
	database: prismaAdapter(prisma, {
		provider: "postgresql",
	}),
	emailAndPassword: {
		enabled: true,
		// requireEmailVerification: true,	// Can't even sign in without a verified email.
		sendResetPassword: async ({ user, url }) => {
			// await sendEmail({
			// 	to: user.email,
			// 	subject: "Reset your password",
			// 	text: `Click the link below to reset your password ${url}`,
			// });
		},
	},
	emailVerification: {
		// sendOnSignUp: true,
		// autoSignInAfterVerification: true,
		sendVerificationEmail: async ({ user, url }) => {
			// await sendEmail({
			// 	to: user.email,
			// 	subject: "Verify your email",
			// 	text: `Click the following link to verify your email:\n${url}`,
			// });
		},
	},
	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
		},
		facebook: {
			clientId: process.env.FACEBOOK_CLIENT_ID as string,
			clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
		},
	},
	user: {
		changeEmail: {
			enabled: true,
			sendChangeEmailVerification: async ({ user, newEmail, url }) => {
				// await sendEmail({
				// 	to: user.email,
				// 	subject: "Approve email change",
				// 	text: `Your email has been changed to ${newEmail}. Click the following link to verify your email:\n${url}`,
				// });
			},
		},
		additionalFields: {
			role: {
				type: "string",
				input: false,
			},
		},
	},

	hooks: {
		before: createAuthMiddleware(async (context) => {
			if (
				context.path === "/sign-up/email" ||
				context.path === "/sign-in/email" ||
				context.path === "/reset-password" ||
				context.path === "/change-password"
			) {
				const email = context.body?.email;
				if (email) {
					const { error } = emailValidator.safeParse(email);
					if (error) {
						throw new APIError("BAD_REQUEST", { message: "Invalid email" });
					}
				}
				const password = context.body?.password || context.body?.newPassword;
				if (password) {
					const { error } = passwordValidator.safeParse(password);
					if (error) {
						throw new APIError("BAD_REQUEST", { message: "Invalid password" });
					}
				}
			}
		}),
	},
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
