import { RedirectToPathname } from "@/components/redirect-to-pathname";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function UnauthorizedPage() {
	return (
		<main className="w-full h-screen flex items-center justify-center">
			<Card className="w-full sm:max-w-md">
				<CardHeader>
					<CardTitle className="text-xl sm:text-2xl text-destructive">401 - Unauthorized</CardTitle>
					<CardDescription className="sr-only">Please sign in to continue.</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Please sign in to continue.</p>
				</CardContent>
				<CardFooter>
						<RedirectToPathname />
				</CardFooter>
			</Card>
		</main>
	);
}
