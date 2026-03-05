"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
} from "@/components/ui/breadcrumb";

import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

type Candidate = {
	id: string;
	name: string;
	title: string;
	image: string;
	skills: string[];
	projectsCount: number;
};

export default function CandidatesClient({
	candidates,
	user,
	role,
}: {
	candidates: Candidate[];
	user: { name: string; email: string };
	role: string;
}) {
	const [search, setSearch] = useState("");

	const filteredCandidates = candidates.filter(
		(candidate) =>
			candidate.name?.toLowerCase().includes(search.toLowerCase()) ||
			candidate.title?.toLowerCase().includes(search.toLowerCase()) ||
			candidate.skills?.join(" ").toLowerCase().includes(search.toLowerCase()),
	);

	return (
		<SidebarProvider>
			<AppSidebar role={role} user={user} />

			<SidebarInset>
				<header className="flex h-16 items-center gap-2 px-4">
					<SidebarTrigger />

					<Separator className="h-4" orientation="vertical" />

					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
							</BreadcrumbItem>

							<BreadcrumbItem>
								<BreadcrumbPage>Candidates</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</header>

				<div className="space-y-8 p-8">
					{/* HEADER */}

					<div className="space-y-1">
						<h1 className="font-semibold text-xl">Search Candidates</h1>

						<p className="text-muted-foreground text-sm">
							Browse developers and view their portfolios
						</p>
					</div>

					{/* SEARCH */}

					<div className="relative max-w-md">
						<Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />

						<Input
							className="pl-9"
							onChange={(e) => setSearch(e.target.value)}
							placeholder="Search by name, title or skills..."
							value={search}
						/>
					</div>

					{/* TABLE */}

					<div className="rounded-lg border bg-card">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className="w-[250px]">Candidate</TableHead>

									<TableHead>Title</TableHead>

									<TableHead>Skills</TableHead>

									<TableHead>Projects</TableHead>
								</TableRow>
							</TableHeader>

							<TableBody>
								{filteredCandidates.length === 0 && (
									<TableRow>
										<TableCell
											className="text-center text-muted-foreground"
											colSpan={4}
										>
											No candidates found
										</TableCell>
									</TableRow>
								)}

								{filteredCandidates.map((candidate) => (
									<TableRow key={candidate.id}>
										{/* Candidate */}

										<TableCell>
											<div className="flex items-center gap-3">
												<Avatar>
													<AvatarImage src={candidate.image} />

													<AvatarFallback>
														{candidate.name?.charAt(0)}
													</AvatarFallback>
												</Avatar>

												<div>
													<Link
														className="font-medium hover:underline"
														href={`/recruiter/candidates/${candidate.id}`}
													>
														{candidate.name}
													</Link>
												</div>
											</div>
										</TableCell>

										{/* Title */}

										<TableCell className="text-muted-foreground">
											{candidate.title || "Student"}
										</TableCell>

										{/* Skills */}

										<TableCell>
											<div className="flex flex-wrap gap-2">
												{candidate.skills?.slice(0, 4).map((skill) => (
													<Badge
														key={`${candidate.id}-${skill}`}
														variant="secondary"
													>
														{skill}
													</Badge>
												))}
											</div>
										</TableCell>

										{/* Projects */}

										<TableCell>
											<span className="text-muted-foreground text-sm">
												{candidate.projectsCount} projects
											</span>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
