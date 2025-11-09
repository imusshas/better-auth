"use client";

import { z } from "zod";

import { LoadingButton } from "@/components/loading-button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { FieldError, FieldGroup, FieldLabel, Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "@/src/lib/auth-client";
import { NotSetup } from "@/components/not-setup";
import { emailValidator } from "@/src/lib/validators";

const formSchema = z.object({
	email: emailValidator,
});

export function ForgotPassword() {
	const [states, setStates] = useState<{ error: string | null; success: string | null }>({
		error: null,
		success: null,
	});

	const form = useForm({
		defaultValues: {
			email: "",
		},
		validators: {
			onChange: formSchema,
			onSubmit: formSchema,
		},

		onSubmit: async ({ value: { email } }) => {
			setStates({ error: null, success: null });
			const { error } = await requestPasswordReset({ email, redirectTo: "/reset-password" });

			if (error) {
				setStates({ error: error.message ?? "Something went wrong.", success: null });
			} else {
				setStates({ error: null, success: "If account exists for this email, we've sent a password reset link." });
				form.reset();
			}
		},
	});

	return (
		<Card className="w-full sm:max-w-md">
			<CardHeader>
				<CardTitle>Better Auth</CardTitle>
				<CardDescription>Get password reset email.</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id="forgot-password-form"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
				>
					<FieldGroup>
						<form.Field name="email">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>Email</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											type="email"
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											onPaste={(e) => field.handleChange(e.currentTarget.value)}
											aria-invalid={isInvalid}
											placeholder="example@no-reply.com"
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
					<p className="text-destructive text-sm">{states.error}</p>
					<form.Subscribe selector={(state) => state.isSubmitting}>
						{(isSubmitting) => (
							<LoadingButton type="submit" loading={isSubmitting} title="Send reset link" form="forgot-password-form">
								Send reset link <NotSetup />
							</LoadingButton>
						)}
					</form.Subscribe>
					<p className="text-sm">{states.success}</p>
				</Field>
			</CardFooter>
		</Card>
	);
}
