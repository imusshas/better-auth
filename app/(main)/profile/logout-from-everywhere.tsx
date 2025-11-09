"use client";

import { LoadingButton } from "@/components/loading-button";
import { Field } from "@/components/ui/field";
import { revokeSessions } from "@/src/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutFromEverywhere() {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);
	const form = useForm({
		onSubmit: async () => {
			const { error } = await revokeSessions();
			if (error) {
				setError(error.message ?? "Something went wrong");
			} else {
				router.push("/sign-in");
			}
		},
	});
	return (
		<form
			id="logout-from-everywhere-form"
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}
		>
			<Field>
				<p className="text-destructive text-sm">{error}</p>
				<form.Subscribe selector={(state) => state.isSubmitting}>
					{(isSubmitting) => (
						<LoadingButton
							loading={isSubmitting}
							type="submit"
							variant="destructive"
							title="Logout from everywhere"
							form="logout-from-everywhere-form"
						>
							Logout from everywhere
						</LoadingButton>
					)}
				</form.Subscribe>
			</Field>
		</form>
	);
}
