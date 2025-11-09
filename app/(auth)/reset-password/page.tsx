import { ResetPassword } from "@/app/(auth)/reset-password/reset-password";

type ResetPasswordPageProps = {
	searchParams: Promise<{ token: string }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
	const { token } = await searchParams;
	if (!token) {
		return (
			<main className="w-full h-screen flex items-center justify-center">
				<p className="text-destructive text-sm">Token is missing.</p>
			</main>
		);
	}

	return (
		<main className="w-full h-screen flex items-center justify-center">
			<ResetPassword token={token} />
		</main>
	);
}
