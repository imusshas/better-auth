"use client";

import { LoadingButton } from "@/components/loading-button";
import { NotSetup } from "@/components/not-setup";
import { sendVerificationEmail } from "@/src/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";

type ResendVerificationEmailProps = {
	email: string;
};

export function ResendVerificationEmail({ email }: ResendVerificationEmailProps) {
	const [states, setStates] = useState<{ error: null | string; success: null | string }>({
		error: null,
		success: null,
	});

	const form = useForm({
		onSubmit: async () => {
			setStates({
				success: null,
				error: null,
			});
			const { error } = await sendVerificationEmail({ email, callbackURL: "/email-verified" });

			if (error) {
				setStates({
					error: error.message ?? "Something went wrong.",
					success: null,
				});
			} else {
				setStates({
					error: null,
					success: "Verification email sent successfully.",
				});
			}
		},
	});

	return (
		<>
			<form
				id="resend-verification-email-form"
				onSubmit={(e) => {
					e.preventDefault();
					form.handleSubmit();
				}}
			>
				<p className={`${states.error ? "text-destructive text-sm" : null} "text-center text-sm"`}>
					{states.error ? states.error : states.success}
				</p>
			</form>
			<form.Subscribe selector={(state) => state.isSubmitting}>
				{(isSubmitting) => (
					<LoadingButton
						type="submit"
						loading={isSubmitting}
						title="Resend verification email"
						form="resend-verification-email-form"
					>
						Resend verification email <NotSetup />
					</LoadingButton>
				)}
			</form.Subscribe>
		</>
	);
}
