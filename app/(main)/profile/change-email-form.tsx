"use client";

import { z } from "zod";

import { LoadingButton } from "@/components/loading-button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { FieldError, FieldGroup, FieldLabel, Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { changeEmail } from "@/src/lib/auth-client";
import { NotSetup } from "@/components/not-setup";
import { emailValidator } from "@/src/lib/validators";

const formSchema = z.object({
	newEmail: emailValidator,
});

type ChangeEmailFormProps = {
	currentEmail: string;
};

export function ChangeEmailForm({ currentEmail }: ChangeEmailFormProps) {
	const [states, setStates] = useState<{ error: string | null; success: string | null }>({
		error: null,
		success: null,
	});

	const form = useForm({
		defaultValues: {
			newEmail: currentEmail,
		},
		validators: {
			onChange: formSchema,
			onSubmit: formSchema,
		},

		onSubmit: async ({ value: { newEmail } }) => {
			setStates({ error: null, success: null });
			const { error } = await changeEmail({ newEmail, callbackURL: "/email-verified" });

			if (error) {
				setStates({ error: error.message ?? "Something went wrong.", success: null });
			} else {
				setStates({ error: null, success: "We've sent a verification link to your new email address." });
				form.reset();
			}
		},
	});

	return (
		<Card className="flex-1 min-w-max">
			<CardHeader>
				<CardTitle>Change Email</CardTitle>
				<CardDescription>Change your current email.</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id="email-change-form"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
				>
					<FieldGroup>
						<form.Field name="newEmail">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>New Email</FieldLabel>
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
							<LoadingButton type="submit" loading={isSubmitting} title="Send reset link" form="email-change-form">
								Request change <NotSetup />
							</LoadingButton>
						)}
					</form.Subscribe>
					<p className="text-sm">{states.success}</p>
				</Field>
			</CardFooter>
		</Card>
	);
}
