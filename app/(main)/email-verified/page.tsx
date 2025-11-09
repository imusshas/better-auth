import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/src/lib/get-session";
import Link from "next/link";
import { forbidden, unauthorized } from "next/navigation";

export default async function VerifyEmail() {
	const session = await getSession();

	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	if (!user.emailVerified) {
		forbidden();
	}

	return (
		<main className="py-5 px-5 sm:px-10 md:px-15 lg:px-20 flex flex-col gap-6">
			<Card className="mx-auto">
				<CardHeader>
					<CardTitle>Email Verified</CardTitle>
					<CardDescription>Email verification successful.</CardDescription>
				</CardHeader>
				<CardContent>
					<p className="opacity-0">Email verification successful.</p>
				</CardContent>
				<CardFooter>
					<Button asChild className="w-full">
						<Link href={"/dashboard"}>Go to dashboard</Link>
					</Button>
				</CardFooter>
			</Card>
		</main>
	);
}
