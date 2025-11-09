"use client";

import { z } from "zod";
import { useForm } from "@tanstack/react-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRef, useState } from "react";
import { LoadingButton } from "@/components/loading-button";
import { imageValidator, nameValidator } from "@/src/lib/validators";
import { User } from "@/src/lib/auth";
import { UserAvatar } from "@/components/user-avatar";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateUser } from "@/src/lib/auth-client";
import { Camera, X } from "lucide-react";

const formSchema = z.object({
	name: nameValidator,
	image: imageValidator,
});

type NameAndAvatarFormProps = {
	user: User;
};

export function NameAndImageForm({ user }: NameAndAvatarFormProps) {
	const router = useRouter();
	const imageRef = useRef<HTMLInputElement>(null);
	const [error, setError] = useState<string | null>(null);

	const form = useForm({
		defaultValues: {
			name: user.name,
			image: user.image,
		},
		validators: {
			onSubmit: formSchema,
			onChange: formSchema,
		},
		onSubmit: async ({ value: { name, image } }) => {
			setError(null);
			const { error } = await updateUser({ name, image });
			if (error) {
				setError(error.message ?? "Something went wrong.");
			} else {
				toast.success("Profile update successful.");
				router.refresh();
			}
		},
	});

	return (
		<Card className="flex-1 min-w-max">
			<CardHeader>
				<CardTitle>Profile Details</CardTitle>
				<CardDescription>Update your profile details.</CardDescription>
			</CardHeader>
			<CardContent>
				<form
					id="name-and-avatar-form"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit();
					}}
				>
					<FieldGroup>
						<form.Field name="image">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

								return (
									<Field data-invalid={isInvalid}>
										<Input
											id={field.name}
											name={field.name}
											ref={imageRef}
											type="file"
											accept="image/*"
											onBlur={field.handleBlur}
											onChange={(e) => {
												const file = e.target.files?.[0];
												if (file) {
													const reader = new FileReader();
													reader.onloadend = () => {
														const base64 = reader.result as string;
														field.handleChange(base64);
													};
													reader.readAsDataURL(file);
												}
											}}
											// onPaste={(e) => {
											// 	const file = e.target.files?.[0];
											// 		if (file) {
											// 			const reader = new FileReader();
											// 			reader.onloadend = () => {
											// 				const base64 = reader.result as string;
											// 				field.handleChange(base64);
											// 			};
											// 			reader.readAsDataURL(file);
											// 		}
											// }}
											aria-invalid={isInvalid}
											placeholder="Upload avatar"
											autoComplete="off"
											className="hidden"
										/>
										<div
											onClick={() => imageRef.current?.click()}
											className="relative group/image max-w-fit mx-auto cursor-pointer"
										>
											<UserAvatar
												name={user.name}
												image={form.state.values.image}
												className={`${
													form.state.values.image !== user.image ? "blur-[0.0625rem]" : ""
												} mx-auto max-h-24 max-w-24 size-24 cursor-pointer transition-opacity duration-300 group-hover/image:opacity-85`}
											/>
											<div className="absolute inset-0 flex items-center justify-center">
												<Camera className="size-10 p-2 rounded-full bg-background/50 opacity-0 transition-opacity duration-300 group-hover/image:opacity-100" />
											</div>

											<div className="absolute inset-0 flex justify-end">
												<X
													className={`${
														form.state.values.image ? "opacity-100" : "opacity-0"
													} size-8 p-1 rounded-full bg-background/50 transition-opacity duration-300`}
													onClick={(e) => {
														e.stopPropagation();
														field.handleChange(null);
													}}
												/>
											</div>
										</div>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
						</form.Field>

						<form.Field name="name">
							{(field) => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>Name</FieldLabel>
										<Input
											id={field.name}
											name={field.name}
											type="text"
											minLength={3}
											maxLength={50}
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											onPaste={(e) => field.handleChange(e.currentTarget.value)}
											aria-invalid={isInvalid}
											placeholder="John Doe"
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
			<CardFooter className="flex flex-col gap-3">
				<Field className="text-center">
					<p className="text-destructive text-sm">{error}</p>
					<form.Subscribe selector={(state) => state.isSubmitting}>
						{(isSubmitting) => (
							<LoadingButton loading={isSubmitting} type="submit" title="Save changes" form="name-and-avatar-form">
								Save changes
							</LoadingButton>
						)}
					</form.Subscribe>
				</Field>
			</CardFooter>
		</Card>
	);
}
