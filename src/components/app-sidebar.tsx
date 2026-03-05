"use client";

import { Bot, Folder, Search, SquareTerminal, User } from "lucide-react";

import type * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarRail,
} from "@/components/ui/sidebar";

type Props = React.ComponentProps<typeof Sidebar> & {
	role: string;
	user: {
		name: string;
		email: string;
	};
};

export function AppSidebar({ role, user, ...props }: Props) {
	const studentMenu = [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: SquareTerminal,
		},
		{
			title: "Profile",
			url: "/profile",
			icon: User,
		},
		{
			title: "Skills",
			url: "/skills",
			icon: Bot,
		},
		{
			title: "Projects",
			url: "/projects",
			icon: Folder,
		},
	];

	const recruiterMenu = [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: SquareTerminal,
		},
		{
			title: "Search Candidates",
			url: "/recruiter/candidates",
			icon: Search,
		},
	];

	const menu = role === "recruiter" ? recruiterMenu : studentMenu;

	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				<div className="flex items-center gap-2 px-4 py-2">
					<div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-bold text-primary-foreground">
						S
					</div>

					<div className="flex flex-col leading-none">
						<span className="font-semibold">Skillo</span>
						<span className="text-muted-foreground text-xs capitalize">
							{role}
						</span>
					</div>
				</div>
			</SidebarHeader>

			<SidebarContent>
				<NavMain items={menu} />
			</SidebarContent>

			<SidebarFooter>
				<NavUser user={user} />
			</SidebarFooter>

			<SidebarRail />
		</Sidebar>
	);
}
