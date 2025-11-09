"use client";

import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { LoadingButton } from "@/components/loading-button";
import { signIn } from "@/src/lib/auth-client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { emailValidator, passwordValidator } from "@/src/lib/validators";
import { GoogleSignIn } from "@/app/(auth)/sign-in/google-sign-in";
import { Separator } from "@/components/ui/separator";
import { FacebookSignIn } from "@/app/(auth)/sign-in/facebook-sign-in";
import { PasswordInput } from "@/components/password-input";

const formSchema = z.object({
	email: emailValidator,
	password: passwordValidator,
	rememberMe: z.boolean(),
});

export function SignInForm() {
	const searchParams = useSearchParams();
	const redirect = searchParams.get("redirect");

	const [error, setError] = useState<string | null>(null);
	const router = useRouter();
	const form = useForm({
		defaultValues: {
			email: "",
			password: "",
			rememberMe: false,
		},
		validators: {
			onSubmit: formSchema,
			onChange: formSchema,
		},
		onSubmit: async ({ value: { email, password, rememberMe } }) => {
			setError(null);
			const { error } = await signIn.email({ email, password, rememberMe });
			if (error) {
				console.log("Sign in error:", error.message);
				setError(error.message ?? "Something went wrong.");
			} else {
				toast.success("Sign in successful.");
				router.push(redirect ?? "/dashboard");
			}
		},
	});

	return (
		<Card className="w-full sm:max-w-md">
			<CardHeader>
				<CardTitle>Better Auth</CardTitle>
				<CardDescription>Sign in to continue.</CardDescription>
			</CardHeader>
			<Separator />
			<CardContent>
				<GoogleSignIn />
				<FacebookSignIn />
			</CardContent>
			<Separator />
			<CardContent>
				<form
					id="sign-in-form"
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
											required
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

						<form.Field name="password">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldGroup className="flex flex-row justify-between gap-3">
											<FieldLabel htmlFor={field.name}>Password</FieldLabel>
											<Link href={"/forgot-password"} className="hover:underline hover:text-muted-foreground">
												<FieldDescription>Forgot Password?</FieldDescription>
											</Link>
										</FieldGroup>
										<PasswordInput
											id={field.name}
											name={field.name}
											required
											minLength={8}
											maxLength={100}
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											onPaste={(e) => field.handleChange(e.currentTarget.value)}
											aria-invalid={isInvalid}
											placeholder="Password"
											autoComplete="off"
										/>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
						</form.Field>

						<form.Field name="rememberMe">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid} orientation="horizontal">
										<Checkbox
											id={field.name}
											name={field.name}
											type="button"
											checked={field.state.value}
											onCheckedChange={(checked) => {
												if (checked) {
													field.handleChange(true);
												} else {
													field.handleChange(false);
												}
											}}
											onBlur={field.handleBlur}
											aria-invalid={isInvalid}
										/>
										<FieldLabel htmlFor={field.name}>Remember Me</FieldLabel>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
						</form.Field>
					</FieldGroup>
				</form>
			</CardContent>
			<CardFooter className="flex flex-col gap-3">
				<Field className="text-center">
					<p className="text-destructive text-sm">{error}</p>
					<form.Subscribe selector={(state) => state.isSubmitting}>
						{(isSubmitting) => (
							<LoadingButton type="submit" loading={isSubmitting} title="Sign in" form="sign-in-form">
								Sign in
							</LoadingButton>
						)}
					</form.Subscribe>
				</Field>

				<p className="text-sm">
					New in better auth?&nbsp;&nbsp;
					<Link href={"/sign-up"} className="text-muted-foreground hover:underline">
						Sign up
					</Link>
				</p>
			</CardFooter>
		</Card>
	);
}
