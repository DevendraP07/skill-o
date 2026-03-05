import { headers } from "next/headers";
import { AppSidebar } from "@/components/app-sidebar";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { auth } from "@/server/better-auth";
import RecruiterDashboard from "./_components/recruiter-dashboard";
import StudentDashboard from "./_components/student-dashboard";

export default async function Page() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	const role = session?.user?.role;

	return (
		<SidebarProvider>
			<AppSidebar
				role={role ?? "student"}
				user={{
					name: session?.user?.name ?? "",
					email: session?.user?.email ?? "",
				}}
			/>
			<SidebarInset>
				<header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
					<div className="flex items-center gap-2 px-4">
						<SidebarTrigger className="-ml-1" />
						<Separator
							className="mr-2 data-[orientation=vertical]:h-4"
							orientation="vertical"
						/>
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem className="hidden md:block">
									<BreadcrumbLink href="#">Skillo</BreadcrumbLink>
								</BreadcrumbItem>
								<BreadcrumbSeparator className="hidden md:block" />
								<BreadcrumbItem>
									<BreadcrumbPage>Dashboard</BreadcrumbPage>
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
					</div>
				</header>

				{/* MAIN CONTENT */}
				<div className="flex flex-1 flex-col gap-4 p-4 pt-0">
					{role === "recruiter" && <RecruiterDashboard />}
					{role === "student" && <StudentDashboard />}
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
