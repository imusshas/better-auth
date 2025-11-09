"use server";

import { getSession } from "@/src/lib/get-session";
import { forbidden, unauthorized } from "next/navigation";

export async function deleteApplication() {
	const session = await getSession();
	const user = session?.user;

	if (!user) {
		unauthorized();
	}

	if (user.role !== "admin") {
		forbidden();
	}
}
