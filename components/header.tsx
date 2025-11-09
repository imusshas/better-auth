import { ThemeToggle } from "@/components/theme-toggle";
import { UserDropDown } from "@/components/user-dropdown";
import { getSession } from "@/src/lib/get-session";
import Link from "next/link";
import { unauthorized } from "next/navigation";

export async function Header() {
	const session = await getSession();

	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	return (
		<header className="bg-background border-b flex justify-between items-center gap-3 px-5 sm:px-10 md:px-15 lg:px-20 py-5">
			<Link href={"/dashboard"} className="mr-auto">
				<h1 className="font-semibold text-xl sm:text-2xl">Better Auth</h1>
			</Link>
			<ThemeToggle />
			<UserDropDown user={user} />
		</header>
	);
}
