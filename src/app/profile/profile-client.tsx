"use client";

import { Camera, Pencil, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { AppSidebar } from "@/components/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { Textarea } from "@/components/ui/textarea";

export default function ProfileClient({
	user,
	role,
}: {
	user: { name: string; email: string };
	role: string;
}) {
	const fileRef = useRef<HTMLInputElement>(null);

	const [profile, setProfile] = useState<any>({
		name: "",
		username: "",
		title: "",
		bio: "",
		image: "",
	});

	const [editing, setEditing] = useState(true);
	const [loading, setLoading] = useState(false);

	const fetchProfile = useCallback(async () => {
		const res = await fetch("/api/profile");

		if (!res.ok) return;

		const data = await res.json();

		if (data?.id) {
			setProfile(data);
			setEditing(false);
		}
	}, []);

	useEffect(() => {
		fetchProfile();
	}, [fetchProfile]);

	const handleSave = async () => {
		setLoading(true);

		const method = profile?.id ? "PUT" : "POST";

		await fetch("/api/profile", {
			method,
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(profile),
		});

		setEditing(false);
		setLoading(false);

		fetchProfile();
	};

	const handleImageUpload = (file: File) => {
		const reader = new FileReader();

		reader.onloadend = () => {
			setProfile({
				...profile,
				image: reader.result,
			});
		};

		reader.readAsDataURL(file);
	};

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
								<BreadcrumbPage>Profile</BreadcrumbPage>
							</BreadcrumbItem>
						</BreadcrumbList>
					</Breadcrumb>
				</header>

				<div className="flex justify-center p-8">
					<Card className="w-full max-w-3xl">
						<CardContent className="space-y-10 p-10">
							{/* Avatar Section */}

							<div className="flex flex-col items-center gap-3">
								<button
									className="relative cursor-pointer"
									onClick={() => fileRef.current?.click()}
									type="button"
								>
									<Avatar className="h-28 w-28">
										<AvatarImage src={profile?.image} />

										<AvatarFallback>
											<User size={28} />
										</AvatarFallback>
									</Avatar>

									{editing && (
										<div className="absolute right-0 bottom-0 rounded-full bg-primary p-2 text-white">
											<Camera size={14} />
										</div>
									)}
								</button>

								<input
									accept="image/*"
									hidden
									onChange={(e) => {
										if (e.target.files?.[0]) {
											handleImageUpload(e.target.files[0]);
										}
									}}
									ref={fileRef}
									type="file"
								/>

								{/* Name + Email */}

								<div className="text-center">
									<h2 className="font-semibold text-xl">
										{profile?.name || user.name}
									</h2>

									<p className="text-muted-foreground text-sm">{user.email}</p>
								</div>
							</div>

							{/* Form Fields */}

							<div className="grid grid-cols-2 gap-6">
								{/* Full Name */}

								<div className="space-y-1">
									<p className="text-muted-foreground text-sm">Full Name</p>

									{editing ? (
										<Input
											onChange={(e) =>
												setProfile({ ...profile, name: e.target.value })
											}
											placeholder="Enter full name"
											value={profile?.name}
										/>
									) : (
										<p>{profile?.name}</p>
									)}
								</div>

								{/* Username */}

								<div className="space-y-1">
									<p className="text-muted-foreground text-sm">Username</p>

									{editing ? (
										<Input
											onChange={(e) =>
												setProfile({ ...profile, username: e.target.value })
											}
											placeholder="Enter username"
											value={profile?.username}
										/>
									) : (
										<p>@{profile?.username}</p>
									)}
								</div>

								{/* Professional Title */}

								<div className="col-span-2 space-y-1">
									<p className="text-muted-foreground text-sm">
										Professional Title
									</p>

									{editing ? (
										<Input
											onChange={(e) =>
												setProfile({ ...profile, title: e.target.value })
											}
											placeholder="Example: Frontend Developer"
											value={profile?.title}
										/>
									) : (
										<p>{profile?.title}</p>
									)}
								</div>
							</div>

							{/* Bio */}

							<div className="space-y-1">
								<p className="text-muted-foreground text-sm">About</p>

								{editing ? (
									<Textarea
										onChange={(e) =>
											setProfile({ ...profile, bio: e.target.value })
										}
										placeholder="Write a short bio about yourself"
										value={profile?.bio}
									/>
								) : (
									<p className="text-sm">{profile?.bio}</p>
								)}
							</div>

							{/* Buttons */}

							<div className="flex justify-end gap-3">
								{!editing && (
									<Button onClick={() => setEditing(true)} variant="outline">
										<Pencil className="mr-2" size={16} />
										Edit
									</Button>
								)}

								{editing && (
									<Button disabled={loading} onClick={handleSave}>
										{loading ? "Saving..." : "Save Profile"}
									</Button>
								)}
							</div>
						</CardContent>
					</Card>
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
