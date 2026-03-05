"use client";

import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";

export function NavUser({
	user,
}: {
	user?: {
		name?: string;
		email?: string;
	};
}) {
	const handleLogout = async () => {
		await fetch("/api/auth/sign-out", { method: "POST" });
		window.location.href = "/";
	};

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton size="lg">
					<Avatar className="h-8 w-8 rounded-lg">
						<AvatarFallback className="rounded-lg">
							{user?.name?.charAt(0) ?? "U"}
						</AvatarFallback>
					</Avatar>

					<div className="grid flex-1 text-left text-sm leading-tight">
						<span className="truncate font-medium">{user?.name ?? "User"}</span>
						<span className="truncate text-xs">{user?.email ?? ""}</span>
					</div>

					<LogOut
						className="ml-auto size-4 cursor-pointer"
						onClick={handleLogout}
					/>
				</SidebarMenuButton>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
