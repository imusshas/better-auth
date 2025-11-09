"use client";

import { z } from "zod";

import { LoadingButton } from "@/components/loading-button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { FieldError, FieldGroup, FieldLabel, Field } from "@/components/ui/field";
import { resetPassword } from "@/src/lib/auth-client";
import { NotSetup } from "@/components/not-setup";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { passwordValidator } from "@/src/lib/validators";
import { PasswordInput } from "@/components/password-input";

const formSchema = z.object({
	newPassword: passwordValidator,
});

type ResetPasswordProps = {
	token: string;
};

export function ResetPassword({ token }: ResetPasswordProps) {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);

	const form = useForm({
		defaultValues: {
			newPassword: "",
		},
		validators: {
			onChange: formSchema,
			onSubmit: formSchema,
		},

		onSubmit: async ({ value: { newPassword } }) => {
			setError(null);

			const { error } = await resetPassword({ newPassword, token });

			if (error) {
				setError(error?.message ?? "Something went wrong.");
			} else {
				toast.success("Password reset successful. You can now sign in.");
				router.push("/sign-in");
			}
		},
	});

	return (
		<Card className="w-full sm:max-w-md">
			<CardHeader>
				<CardTitle>Better Auth</CardTitle>
				<CardDescription>Reset your password.</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id="reset-password-form"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
				>
					<FieldGroup>
						<form.Field name="newPassword">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>New Password</FieldLabel>

										<PasswordInput
											id={field.name}
											name={field.name}
											minLength={8}
											maxLength={100}
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											onPaste={(e) => field.handleChange(e.currentTarget.value)}
											aria-invalid={isInvalid}
											placeholder="New password"
											autoComplete="off"
										/>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
						</form.Field>
					</FieldGroup>
				</form>
			</CardContent>
			<CardFooter>
				<Field className="text-center">
					<p className="text-destructive text-sm">{error}</p>
					<form.Subscribe selector={(state) => state.isSubmitting}>
						{(isSubmitting) => (
							<LoadingButton type="submit" loading={isSubmitting} title="Reset in" form="reset-password-form">
								Reset Password <NotSetup />
							</LoadingButton>
						)}
					</form.Subscribe>
				</Field>
			</CardFooter>
		</Card>
	);
}
