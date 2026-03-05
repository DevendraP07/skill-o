"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

type Skill = {
	id: string;
	name: string;
};

type Project = {
	id: string;
	title: string;
	description: string;
	techStack: string;
	githubUrl: string;
	liveUrl: string;
	image: string;
};

export default function CandidateProfileClient({
	profile,
	skills,
	projects,
	user,
	role,
}: {
	profile: any;
	skills: Skill[];
	projects: Project[];
	user: { name: string; email: string };
	role: string;
}) {
	return (
		<SidebarProvider>
			<AppSidebar role={role} user={user} />

			<SidebarInset>
				{/* HEADER */}

				<header className="flex h-16 items-center gap-2 px-4">
					<SidebarTrigger />

					<Separator className="h-4" orientation="vertical" />

					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
							</BreadcrumbItem>

							<BreadcrumbItem>
								<BreadcrumbLink href="/recruiter/candidates">
									Candidates
								</BreadcrumbLink>
							</BreadcrumbItem>

							<BreadcrumbItem>
								<BreadcrumbPage>Portfolio</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</header>

				{/* PAGE CONTENT */}

				<div className="space-y-10 p-8">
					{/* BACK BUTTON */}

					<Link
						className="flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground"
						href="/recruiter/candidates"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to Candidates
					</Link>

					{/* PROFILE HEADER */}

					<Card className="overflow-hidden">
						<CardContent className="flex flex-col gap-6 p-8 md:flex-row md:items-center">
							<Avatar className="h-24 w-24">
								<AvatarImage src={profile.image} />

								<AvatarFallback>{profile.name?.charAt(0)}</AvatarFallback>
							</Avatar>

							<div className="space-y-2">
								<h1 className="font-semibold text-2xl">{profile.name}</h1>

								<p className="max-w-xl text-sm">{profile.email}</p>

								<p className="text-muted-foreground text-sm">
									{profile.title || "Student Developer"}
								</p>

								<p className="max-w-xl text-sm">{profile.bio}</p>
							</div>
						</CardContent>
					</Card>

					{/* SKILLS */}

					<Card>
						<CardContent className="space-y-4 p-6">
							<h2 className="font-semibold text-lg">Skills</h2>

							<div className="flex flex-wrap gap-3">
								{skills.length === 0 && (
									<p className="text-muted-foreground text-sm">
										No skills listed
									</p>
								)}

								{skills.map((skill) => (
									<Badge
										className="px-3 py-1 text-sm"
										key={skill.id}
										variant="secondary"
									>
										{skill.name}
									</Badge>
								))}
							</div>
						</CardContent>
					</Card>

					{/* PROJECTS */}

					<Card>
						<CardContent className="space-y-6 p-6">
							<h2 className="font-semibold text-lg">Projects</h2>

							{projects.length === 0 && (
								<p className="text-muted-foreground text-sm">
									No projects uploaded
								</p>
							)}

							<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
								{projects.map((project) => (
									<Card
										className="overflow-hidden transition hover:shadow-lg"
										key={project.id}
									>
										{project.image && (
											<Image
												alt={project.title}
												className="h-44 w-full object-cover"
												height={300}
												src={project.image}
												width={500}
											/>
										)}

										<CardContent className="space-y-3 p-4">
											<h3 className="font-semibold">{project.title}</h3>

											<p className="line-clamp-3 text-muted-foreground text-sm">
												{project.description}
											</p>

											<p className="text-xs">
												<strong>Tech:</strong> {project.techStack}
											</p>

											<div className="flex gap-3 pt-2">
												{project.githubUrl && (
													<Button asChild size="sm" variant="outline">
														<a href={project.githubUrl} target="_blank">
															GitHub
														</a>
													</Button>
												)}

												{project.liveUrl && (
													<Button asChild size="sm">
														<a href={project.liveUrl} target="_blank">
															Live Demo
														</a>
													</Button>
												)}
											</div>
										</CardContent>
									</Card>
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
