"use client";

import { deleteApplication } from "@/app/(main)/admin/actions";
import { LoadingButton } from "@/components/loading-button";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";

export function DeleteApplication() {
	const [isPending, startTransition] = useTransition();

	async function handleDeleteApplication() {
		startTransition(async () => {
			try {
				await deleteApplication();
				toast.success("Application deletion authorized successfully");
			} catch (error) {
				console.error(error);
				toast.error("Something went wrong");
			}
		});
	}
	return (
		<Card className="w-full sm:max-w-md mx-auto bg-destructive/5">
			<CardHeader>
				<CardTitle className="text-xl sm:text-2xl">Delete Application</CardTitle>
				<CardDescription>This action will entirely delete the application. This cannot be undone.</CardDescription>
			</CardHeader>
			<CardFooter className="flex flex-col gap-3">
				<LoadingButton loading={isPending} onClick={handleDeleteApplication} variant={"destructive"} className="w-full">
					Delete Application
				</LoadingButton>
				<Button asChild className="w-full">
					<Link href={"/dashboard"}>Back to dashboard</Link>
				</Button>
			</CardFooter>
		</Card>
	);
}
