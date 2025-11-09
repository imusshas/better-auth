"use client";

import { FacebookIcon } from "@/components/icons/facebook-icon";
import { LoadingButton } from "@/components/loading-button";
import { Field } from "@/components/ui/field";
import { signIn } from "@/src/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export function FacebookSignIn() {
	const searchParams = useSearchParams();
		const redirect = searchParams.get("redirect");
	const [error, setError] = useState<string | null>(null);
	const form = useForm({
		onSubmit: async () => {
			const { error } = await signIn.social({
				provider: "facebook",
				callbackURL: redirect ?? "/dashboard",
			});

			if (error) {
				setError(error.message ?? "Something went wrong");
			}
		},
	});
	return (
		<>
			<form
				id="facebook-sign-in-form"
				onSubmit={(e) => {
					e.preventDefault();
					form.handleSubmit();
				}}
			/>
			<Field className="text-center">
				<p className="text-destructive text-sm">{error}</p>
				<form.Subscribe selector={(state) => state.isSubmitting}>
					{(isSubmitting) => (
						<LoadingButton
							type="submit"
							loading={isSubmitting}
							title="Continue with facebook"
							form="facebook-sign-in-form"
						>
							<span>Continue with</span>
							<FacebookIcon className="size-6" />
						</LoadingButton>
					)}
				</form.Subscribe>
			</Field>
		</>
	);
}
