"use client";

import { Pencil, Plus, Trash } from "lucide-react";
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
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";

export default function SkillsClient({
	user,
	role,
}: {
	user: { name: string; email: string };
	role: string;
}) {
	const [loading, setLoading] = useState(true);
	const [skills, setSkills] = useState<any[]>([]);
	const [editingSkill, setEditingSkill] = useState<any | null>(null);
	const [creating, setCreating] = useState(false);

	const [form, setForm] = useState({
		name: "",
		category: "",
		level: "Beginner",
	});

	const fetchSkills = useCallback(async () => {
		const res = await fetch("/api/skills");
		const data = await res.json();
		setSkills(data);
		setLoading(false);
	}, []);

	useEffect(() => {
		fetchSkills();
	}, [fetchSkills]);

	const saveSkill = async () => {
		await fetch("/api/skills", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify([form]),
		});

		setForm({ name: "", category: "", level: "Beginner" });
		setCreating(false);
		fetchSkills();
	};

	const updateSkill = async () => {
		await fetch(`/api/skills/${editingSkill.id}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(editingSkill),
		});

		setEditingSkill(null);
		fetchSkills();
	};

	const deleteSkill = async (id: string) => {
		await fetch(`/api/skills/${id}`, {
			method: "DELETE",
		});

		fetchSkills();
	};

	if (loading) return <div className="p-10">Loading skills...</div>;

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
								<BreadcrumbPage>Skills</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</header>

				<div className="space-y-8 p-8">
					{/* HEADER */}

					<div className="flex items-center justify-between">
						<h1 className="font-semibold text-xl">Skills</h1>

						<Button
							className="flex items-center gap-2"
							onClick={() => setCreating(true)}
						>
							<Plus size={16} />
							Add Skill
						</Button>
					</div>

					{/* CREATE FORM */}

					{creating && (
						<Card className="max-w-xl">
							<CardContent className="space-y-4 p-6">
								<Input
									onChange={(e) => setForm({ ...form, name: e.target.value })}
									placeholder="Skill name"
									value={form.name}
								/>

								<Input
									onChange={(e) =>
										setForm({ ...form, category: e.target.value })
									}
									placeholder="Category"
									value={form.category}
								/>

								<Select
									onValueChange={(v) => setForm({ ...form, level: v })}
									value={form.level}
								>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>

									<SelectContent>
										<SelectItem value="Beginner">Beginner</SelectItem>
										<SelectItem value="Intermediate">Intermediate</SelectItem>
										<SelectItem value="Advanced">Advanced</SelectItem>
									</SelectContent>
								</Select>

								<div className="flex gap-3">
									<Button
										onClick={() => {
											setCreating(false);
											setForm({
												name: "",
												category: "",
												level: "Beginner",
											});
										}}
										variant="outline"
									>
										Cancel
									</Button>

									<Button onClick={saveSkill}>Save Skill</Button>
								</div>
							</CardContent>
						</Card>
					)}

					{/* SKILLS GRID */}

					<div className="grid gap-6 md:grid-cols-3">
						{skills.map((skill) => (
							<Card key={skill.id}>
								<CardContent className="space-y-3 p-5">
									{editingSkill?.id === skill.id ? (
										<>
											<Input
												onChange={(e) =>
													setEditingSkill({
														...editingSkill,
														name: e.target.value,
													})
												}
												value={editingSkill.name}
											/>
											<Input
												onChange={(e) =>
													setEditingSkill({
														...editingSkill,
														category: e.target.value,
													})
												}
												value={editingSkill.category}
											/>
											<Select
												onValueChange={(v) =>
													setEditingSkill({
														...editingSkill,
														level: v,
													})
												}
												value={editingSkill.level}
											>
												<SelectTrigger>
													<SelectValue />
												</SelectTrigger>

												<SelectContent>
													<SelectItem value="Beginner">Beginner</SelectItem>

													<SelectItem value="Intermediate">
														Intermediate
													</SelectItem>

													<SelectItem value="Advanced">Advanced</SelectItem>
												</SelectContent>
											</Select>
											<div className="flex gap-3 pt-2">
												<Button
													onClick={() => setEditingSkill(null)}
													variant="outline"
												>
													Cancel
												</Button>

												<Button onClick={updateSkill}>Update</Button>
											</div>{" "}
										</>
									) : (
										<>
											<h3 className="font-medium">{skill.name}</h3>

											<p className="text-muted-foreground text-sm">
												{skill.category}
											</p>

											<p className="font-medium text-xs">{skill.level}</p>

											<div className="flex gap-3 pt-2">
												<Pencil
													className="cursor-pointer"
													onClick={() => setEditingSkill(skill)}
													size={16}
												/>

												<Trash
													className="cursor-pointer text-red-500"
													onClick={() => deleteSkill(skill.id)}
													size={16}
												/>
											</div>
										</>
									)}
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
