import { ChangePasswordForm } from "@/app/(main)/profile/change-password-form";
import { ChangeEmailForm } from "@/app/(main)/profile/change-email-form";
import { LogoutFromOtherDevices } from "@/app/(main)/profile/log-out-from-other-devices";
import { LogoutFromEverywhere } from "@/app/(main)/profile/logout-from-everywhere";
import { NameAndImageForm } from "@/app/(main)/profile/name-and-image-form";
import { getSession } from "@/src/lib/get-session";
import { unauthorized } from "next/navigation";

export default async function ProfilePage() {
	const session = await getSession();

	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	return (
		<main className="py-5 px-5 sm:px-10 md:px-15 lg:px-20 flex flex-col gap-6">
			<Title />
			<section className="flex gap-6 flex-wrap">
				<NameAndImageForm user={user} />
				<ChangeEmailForm currentEmail={user.email} />
				<ChangePasswordForm />
			</section>
		</main>
	);
}

function Title() {
	return (
		<article className="flex justify-between gap-3 flex-wrap">
			<div>
				<h1 className="text-lg sm:text-xl font-semibold ">Profile</h1>
				<p className="text-sm text-muted-foreground">Update your profile details, email and password.</p>
			</div>
			<div>
				<LogoutFromEverywhere />
				<LogoutFromOtherDevices />
			</div>
		</article>
	);
}
