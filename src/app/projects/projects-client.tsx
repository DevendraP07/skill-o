"use client";

import { Pencil, Plus, Trash } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
} from "@/components/ui/breadcrumb";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

import { Textarea } from "@/components/ui/textarea";

type Project = {
	id: string;
	title: string;
	description: string;
	techStack: string;
	githubUrl: string;
	liveUrl: string;
	image: string;
};

export default function ProjectsClient({
	user,
	role,
}: {
	user: { name: string; email: string };
	role: string;
}) {
	const [projects, setProjects] = useState<Project[]>([]);
	const [loading, setLoading] = useState(true);

	const [createOpen, setCreateOpen] = useState(false);
	const [viewProject, setViewProject] = useState<Project | null>(null);
	const [editProject, setEditProject] = useState<Project | null>(null);

	const [form, setForm] = useState({
		title: "",
		description: "",
		techStack: "",
		githubUrl: "",
		liveUrl: "",
		image: "",
	});

	const fetchProjects = useCallback(async () => {
		const res = await fetch("/api/projects");
		const data = await res.json();

		setProjects(data);
		setLoading(false);
	}, []);

	useEffect(() => {
		fetchProjects();
	}, [fetchProjects]);

	const saveProject = async () => {
		await fetch("/api/projects", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(form),
		});

		setCreateOpen(false);

		setForm({
			title: "",
			description: "",
			techStack: "",
			githubUrl: "",
			liveUrl: "",
			image: "",
		});

		fetchProjects();
	};

	const updateProject = async () => {
		await fetch(`/api/projects/${editProject?.id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(editProject),
		});

		setEditProject(null);
		fetchProjects();
	};

	const deleteProject = async (id: string) => {
		await fetch(`/api/projects/${id}`, {
			method: "DELETE",
		});

		fetchProjects();
	};

	const removeImage = () => {
		if (editProject) {
			setEditProject({
				...editProject,
				image: "",
			});
		}
	};

	if (loading) {
		return <div className="p-10">Loading projects...</div>;
	}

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
								<BreadcrumbPage>Projects</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</header>

				<div className="space-y-8 p-8">
					<div className="flex items-center justify-between">
						<h1 className="font-semibold text-xl">Projects</h1>

						<Button className="flex gap-2" onClick={() => setCreateOpen(true)}>
							<Plus size={16} />
							Add Project
						</Button>
					</div>

					{/* PROJECT CARDS */}

					<div className="grid gap-6 md:grid-cols-3">
						{projects.map((project) => (
							<Card
								className="cursor-pointer overflow-hidden rounded-xl transition hover:shadow-md"
								key={project.id}
								onClick={() => setViewProject(project)}
							>
								{project.image && (
									<Image
										alt={project.title}
										className="h-48 w-full object-cover"
										height={250}
										src={project.image}
										width={500}
									/>
								)}

								<div className="space-y-3 p-5">
									<h3 className="font-semibold text-lg">{project.title}</h3>

									<p className="line-clamp-2 text-muted-foreground text-sm">
										{project.description}
									</p>

									<p className="text-muted-foreground text-xs">
										{project.techStack}
									</p>

									<div className="flex justify-end gap-4 pt-2">
										<Pencil
											className="cursor-pointer text-muted-foreground hover:text-foreground"
											onClick={(e) => {
												e.stopPropagation();
												setEditProject(project);
											}}
											size={16}
										/>

										<Trash
											className="cursor-pointer text-red-500"
											onClick={(e) => {
												e.stopPropagation();
												deleteProject(project.id);
											}}
											size={16}
										/>
									</div>
								</div>
							</Card>
						))}
					</div>
				</div>

				{/* VIEW PROJECT */}

				<Dialog onOpenChange={() => setViewProject(null)} open={!!viewProject}>
					<DialogContent className="max-w-xl">
						<DialogHeader>
							<DialogTitle>{viewProject?.title}</DialogTitle>
						</DialogHeader>

						{viewProject?.image && (
							<Image
								alt={viewProject.title}
								className="rounded-md object-cover"
								height={300}
								src={viewProject.image}
								width={600}
							/>
						)}

						<p className="text-muted-foreground text-sm">
							{viewProject?.description}
						</p>

						<p className="text-sm">
							<strong>Tech Stack:</strong> {viewProject?.techStack}
						</p>

						<div className="flex gap-4 pt-3">
							<a
								className="text-primary underline"
								href={viewProject?.githubUrl}
								target="_blank"
							>
								GitHub
							</a>

							<a
								className="text-primary underline"
								href={viewProject?.liveUrl}
								target="_blank"
							>
								Live Demo
							</a>
						</div>
					</DialogContent>
				</Dialog>

				{/* CREATE PROJECT */}

				<Dialog onOpenChange={setCreateOpen} open={createOpen}>
					<DialogContent className="max-h-[80vh] space-y-4 overflow-y-auto">
						<DialogHeader>
							<DialogTitle>Add Project</DialogTitle>
						</DialogHeader>

						<div className="space-y-4">
							<div className="space-y-1">
								<p className="font-medium text-sm">Project Title</p>
								<Input
									onChange={(e) => setForm({ ...form, title: e.target.value })}
									value={form.title}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Project Description</p>
								<Textarea
									onChange={(e) =>
										setForm({ ...form, description: e.target.value })
									}
									value={form.description}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Tech Stack</p>
								<Input
									onChange={(e) =>
										setForm({ ...form, techStack: e.target.value })
									}
									value={form.techStack}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">GitHub Repository URL</p>
								<Input
									onChange={(e) =>
										setForm({ ...form, githubUrl: e.target.value })
									}
									value={form.githubUrl}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Live Demo URL</p>
								<Input
									onChange={(e) =>
										setForm({ ...form, liveUrl: e.target.value })
									}
									value={form.liveUrl}
								/>
							</div>

							<div className="space-y-2">
								<p className="font-medium text-sm">Project Thumbnail</p>

								<Input
									accept="image/*"
									onChange={(e) => {
										const file = e.target.files?.[0];

										if (!file) return;

										const reader = new FileReader();

										reader.onloadend = () => {
											setForm({
												...form,
												image: reader.result as string,
											});
										};

										reader.readAsDataURL(file);
									}}
									type="file"
								/>

								{form.image && (
									<Image
										alt="thumbnail preview"
										className="rounded-md"
										height={200}
										src={form.image}
										width={400}
									/>
								)}
							</div>
						</div>

						<div className="flex gap-3">
							<Button onClick={() => setCreateOpen(false)} variant="outline">
								Cancel
							</Button>

							<Button onClick={saveProject}>Save Project</Button>
						</div>
					</DialogContent>
				</Dialog>

				{/* EDIT PROJECT */}

				<Dialog onOpenChange={() => setEditProject(null)} open={!!editProject}>
					<DialogContent className="max-h-[80vh] space-y-4 overflow-y-auto">
						<DialogHeader>
							<DialogTitle>Edit Project</DialogTitle>
						</DialogHeader>

						<div className="space-y-4">
							<div className="space-y-1">
								<p className="font-medium text-sm">Project Title</p>
								<Input
									onChange={(e) =>
										setEditProject({
											...editProject!,
											title: e.target.value,
										})
									}
									value={editProject?.title || ""}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Project Description</p>
								<Textarea
									onChange={(e) =>
										setEditProject({
											...editProject!,
											description: e.target.value,
										})
									}
									value={editProject?.description || ""}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Tech Stack</p>
								<Input
									onChange={(e) =>
										setEditProject({
											...editProject!,
											techStack: e.target.value,
										})
									}
									value={editProject?.techStack || ""}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">GitHub Repository URL</p>
								<Input
									onChange={(e) =>
										setEditProject({
											...editProject!,
											githubUrl: e.target.value,
										})
									}
									value={editProject?.githubUrl || ""}
								/>
							</div>

							<div className="space-y-1">
								<p className="font-medium text-sm">Live Demo URL</p>
								<Input
									onChange={(e) =>
										setEditProject({
											...editProject!,
											liveUrl: e.target.value,
										})
									}
									value={editProject?.liveUrl || ""}
								/>
							</div>

							<div className="space-y-2">
								<p className="font-medium text-sm">Project Thumbnail</p>

								<Input
									accept="image/*"
									onChange={(e) => {
										const file = e.target.files?.[0];

										if (!file) return;

										const reader = new FileReader();

										reader.onloadend = () => {
											setEditProject({
												...editProject!,
												image: reader.result as string,
											});
										};

										reader.readAsDataURL(file);
									}}
									type="file"
								/>

								{editProject?.image && (
									<Image
										alt="project thumbnail"
										className="rounded-md"
										height={200}
										src={editProject.image}
										width={400}
									/>
								)}
							</div>
						</div>

						<div className="flex gap-3">
							<Button onClick={() => setEditProject(null)} variant="outline">
								Cancel
							</Button>
							<Button onClick={removeImage} variant="destructive">
								Remove Image
							</Button>

							<Button onClick={updateProject}>Update Project</Button>
						</div>
					</DialogContent>
				</Dialog>
			</SidebarInset>
		</SidebarProvider>
	);
}
