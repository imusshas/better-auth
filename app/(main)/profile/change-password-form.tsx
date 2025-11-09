"use client";

import { z } from "zod";

import { LoadingButton } from "@/components/loading-button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { FieldError, FieldGroup, FieldLabel, Field } from "@/components/ui/field";
import { changePassword } from "@/src/lib/auth-client";
import { toast } from "sonner";
import { passwordValidator } from "@/src/lib/validators";
import { PasswordInput } from "@/components/password-input";

const formSchema = z
	.object({
		currentPassword: passwordValidator,
		newPassword: passwordValidator,
	})
	.refine((data) => data.currentPassword !== data.newPassword, {
		message: "New password must be different from current password.",
		path: ["newPassword"],
	});

export function ChangePasswordForm() {
	const [error, setError] = useState<string | null>(null);

	const form = useForm({
		defaultValues: {
			currentPassword: "",
			newPassword: "",
		},
		validators: {
			onChange: formSchema,
			onSubmit: formSchema,
		},

		onSubmit: async ({ value: { currentPassword, newPassword } }) => {
			setError(null);

			const { error } = await changePassword({ currentPassword, newPassword, revokeOtherSessions: true });

			if (error) {
				setError(error?.message ?? "Something went wrong.");
			} else {
				form.reset();
				toast.success("Password change successful.");
			}
		},
	});

	return (
		<Card className="flex-1 min-w-max">
			<CardHeader>
				<CardTitle>Change Password</CardTitle>
				<CardDescription>Change your current password.</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id="change-password-form"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
				>
					<FieldGroup>
						<form.Field name="currentPassword">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>Current Password</FieldLabel>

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
											placeholder="Current password"
											autoComplete="off"
										/>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
						</form.Field>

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
							<LoadingButton type="submit" loading={isSubmitting} title="Change in" form="change-password-form">
								Change Password
							</LoadingButton>
						)}
					</form.Subscribe>
				</Field>
			</CardFooter>
		</Card>
	);
}
