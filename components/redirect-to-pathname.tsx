"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function RedirectToPathname() {
	const pathname = usePathname();
	return (
		<Button asChild className="mx-auto">
			<Link href={`/sign-in?redirect=${pathname}`}>Sign in</Link>
		</Button>
	);
}
