import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "@/src/lib/auth";
import { getSession } from "@/src/lib/get-session";
import { CalendarDays, Mail, ShieldIcon, UserIcon } from "lucide-react";

import { unauthorized } from "next/navigation";
import Link from "next/link";
import { NotSetup } from "@/components/not-setup";

export default async function DashboardPage() {
	const session = await getSession();
	const user = session?.user;

	if (!user) unauthorized();

	return (
		<main className="py-5 px-5 sm:px-10 md:px-15 lg:px-20 flex flex-col gap-6">
			<Title />
			<VerifyEmail user={user} />
			<Profile user={user} />
		</main>
	);
}

function Title() {
	return (
		<div>
			<h1 className="text-lg sm:text-xl font-semibold ">Dashboard</h1>
			<p className="text-sm text-muted-foreground">Welcome back! Here is your account overview.</p>
		</div>
	);
}

type ProfileProps = {
	user: User;
};

function VerifyEmail({ user }: ProfileProps) {
	if (user.emailVerified) return null;

	return (
		<article className="flex flex-wrap items-center gap-3 bg-amber-100 dark:bg-amber-950 p-5 rounded-xl">
			<Mail className="size-5 text-amber-500" />
			<p>Please verify your email to access all the features</p>
			<Button className="ml-auto" asChild>
				<Link href={"/verify-email"}>
					Verify Email <NotSetup />
				</Link>
			</Button>
		</article>
	);
}

function Profile({ user }: ProfileProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<UserIcon />
					Profile Information
				</CardTitle>
				<CardDescription>Your account details and current status</CardDescription>
			</CardHeader>
			<CardContent className="flex gap-8 flex-wrap">
				<article className="flex flex-col items-center gap-3">
					<UserAvatar name={user.name} image={user.image} className="size-24" />
					<AdminRolePreview user={user} />
				</article>
				<article className="flex flex-col gap-3">
					<h3 className="font-sans font-semibold text-lg sm:text-xl">{user.name}</h3>
					<p className="text-muted-foreground">{user.email}</p>
					<p className="mt-4">
						<CalendarDays className="size-5 inline mr-2" />
						<span className="text-muted-foreground text-sm">Member Since</span>
					</p>
					<p className="text-lg font-medium mt-1">
						{user.createdAt.toLocaleString("default", { month: "long" })} {user.createdAt.getDate()},{" "}
						{user.createdAt.getFullYear()}
					</p>
				</article>
			</CardContent>
		</Card>
	);
}

function AdminRolePreview({ user }: ProfileProps) {
	if (user.role !== "admin") return null;

	return (
		<p className="text-sm font-medium flex items-center gap-1 px-2 py-0.5 rounded bg-primary text-primary-foreground">
			<ShieldIcon className="size-3" /> <span>{user.role}</span>
		</p>
	);
}
