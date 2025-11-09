import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type LoadingButtonProps = {
	loading: boolean;
	children: React.ReactNode;
	variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";
	size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled">;

export function LoadingButton({
	children,
	loading,
	variant = "default",
	size = "default",
	...props
}: LoadingButtonProps) {
	const { className, ...otherProps } = { ...props };
	return (
		<Button
			{...otherProps}
			className={cn("w-full flex items-center justify-center gap-3", className)}
			disabled={loading}
			variant={variant}
			size={size}
		>
			{loading ? (
				<>
					<Loader2 className="size-5 animate-spin" />
					{children}
				</>
			) : (
				children
			)}
		</Button>
	);
}
