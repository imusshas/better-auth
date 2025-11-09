"use client";

import { LoadingButton } from "@/components/loading-button";
import { signOut } from "@/src/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function SignOutButton() {
	const router = useRouter();

	const form = useForm({
		onSubmit: async () => {
			const { error } = await signOut();

			if (error) {
				toast.error(error.message ?? "Something went wrong.");
			} else {
				toast.success("Logout successful.");
				router.push("/sign-in");
			}
		},
	});

	return (
		<form
			id="sign-out-form"
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}
		>
			<form.Subscribe selector={(state) => state.isSubmitting}>
				{(isSubmitting) => (
					<LoadingButton
						variant="ghost"
						type="submit"
						className="text-destructive justify-start gap-2 hover:text-destructive"
						loading={isSubmitting}
						title="Sign out"
						form="sign-out-form"
					>
						<LogOutIcon className={`size-5 ${isSubmitting && "hidden"}`} />
						<span>Sign out</span>
					</LoadingButton>
				)}
			</form.Subscribe>
		</form>
	);
}
