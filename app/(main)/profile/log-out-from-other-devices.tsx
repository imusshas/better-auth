"use client";

import { LoadingButton } from "@/components/loading-button";
import { Field } from "@/components/ui/field";
import { revokeOtherSessions } from "@/src/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import { toast } from "sonner";

export function LogoutFromOtherDevices() {
	const [error, setError] = useState<string | null>(null);
	const form = useForm({
		onSubmit: async () => {
			const { error } = await revokeOtherSessions();
			if (error) {
				setError(error.message ?? "Something went wrong");
			} else {
				toast.success("Logout successful from all other devices.");
			}
		},
	});
	return (
		<form
			id="logout-from-other-devices-form"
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
							variant="outline"
							title="Logout from other devices"
							form="logout-from-other-devices-form"
							className="text-destructive border-destructive hover:text-destructive"
						>
							Logout from other devices
						</LoadingButton>
					)}
				</form.Subscribe>
			</Field>
		</form>
	);
}
