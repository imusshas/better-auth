import { nextCookies } from "better-auth/next-js";
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { auth } from "@/src/lib/auth";

export const {
	signIn,
	signUp,
	signOut,
	useSession,
	sendVerificationEmail,
	requestPasswordReset,
	resetPassword,
	updateUser,
	changePassword,
	changeEmail,
	deleteUser,
	revokeSessions,
	revokeOtherSessions,
} = createAuthClient({
	plugins: [inferAdditionalFields<typeof auth>(), nextCookies()],
});
