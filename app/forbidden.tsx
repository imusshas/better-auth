import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function ForbiddenPage() {
	return (
		<main className="w-full h-screen flex items-center justify-center">
			<Card className="w-full sm:max-w-md">
				<CardHeader>
					<CardTitle className="text-xl sm:text-2xl text-destructive">403 - Forbidden</CardTitle>
					<CardDescription className="sr-only">You cannot access this content.</CardDescription>
				</CardHeader>
				<CardContent>
					<p>You cannot access this content.</p>
				</CardContent>
				<CardFooter>
					<Button asChild className="ml-auto">
						<Link href={"/dashboard"}>Back to dashboard</Link>
					</Button>
				</CardFooter>
			</Card>
		</main>
	);
}
