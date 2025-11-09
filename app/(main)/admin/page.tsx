import { DeleteApplication } from "@/app/(main)/admin/delete-application";
import { getSession } from "@/src/lib/get-session";
import { forbidden, unauthorized } from "next/navigation";

export default async function AdminPage() {
	const session = await getSession();
	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	if (user.role !== "admin") {
		forbidden();
	}

	return (
		<main className="py-5 px-5 sm:px-10 md:px-15 lg:px-20 flex flex-col gap-6">
			<Title />
			<DeleteApplication />
		</main>
	);
}

function Title() {
	return (
		<div>
			<h1 className="text-lg sm:text-xl font-semibold ">Admin</h1>
			<p className="text-sm text-muted-foreground">Careful! You have administration access.</p>
		</div>
	);
}
