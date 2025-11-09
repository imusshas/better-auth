import { ResendVerificationEmail } from "@/app/(main)/verify-email/resend-verification-email";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/src/lib/get-session";
import { forbidden, unauthorized } from "next/navigation";

export default async function VerifyEmail() {
	const session = await getSession();

	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	if (user.emailVerified) {
		forbidden();
	}

	return (
		<main className="py-5 px-5 sm:px-10 md:px-15 lg:px-20 flex flex-col gap-6">
			<Card className="mx-auto">
				<CardHeader>
					<CardTitle>Verify your email</CardTitle>
					<CardDescription>A verification email is sent to your email.</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Please check your email to verify your account.</p>
				</CardContent>
				<CardFooter className="flex-col">
					<ResendVerificationEmail email={user.email} />
				</CardFooter>
			</Card>
		</main>
	);
}
