import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/src/lib/get-session";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
	const session = await getSession();
	const user = session?.user;

	if (user) {
		redirect("/dashboard");
	}
	return (
		<main className="h-screen w-full flex items-center justify-center gap-3">
			<Card className="w-full sm:max-w-md">
				<CardHeader>
					<CardTitle>Better Auth</CardTitle>
					<CardDescription>Welcome to better auth.</CardDescription>
				</CardHeader>
				<CardContent>
					Better auth is an application for authentication and authorization management. Sign in or sign up to continue.
				</CardContent>
				<CardFooter className="flex justify-end gap-3">
					<Button asChild>
						<Link href={"/sign-in"}>Sign in</Link>
					</Button>
					<Button variant={"outline"} asChild>
						<Link href={"/sign-up"}>Sign up</Link>
					</Button>
				</CardFooter>
			</Card>
		</main>
	);
}
