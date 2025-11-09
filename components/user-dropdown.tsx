import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { ShieldIcon, UserIcon } from "lucide-react";
import { User } from "@/src/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";
import { Separator } from "@/components/ui/separator";

type UserDropDownProps = {
	user: User;
};

export async function UserDropDown({ user }: UserDropDownProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size={"icon"} className="rounded-full">
					<UserAvatar name={user.name} image={user.image} />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuItem>{user.email}</DropdownMenuItem>
				<Separator />
				<DropdownMenuItem asChild>
					<Link href={`/profile`} className="flex items-center gap-2 cursor-pointer">
						<UserIcon />
						Profile
					</Link>
				</DropdownMenuItem>
				<AdminItem user={user} />
				<DropdownMenuItem asChild>
					<SignOutButton />
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function AdminItem({ user }: UserDropDownProps) {
	if (user.role !== "admin") return null;

	return (
		<DropdownMenuItem asChild>
			<Link href={`/admin`} className="flex items-center gap-2 cursor-pointer">
				<ShieldIcon />
				Admin
			</Link>
		</DropdownMenuItem>
	);
}
