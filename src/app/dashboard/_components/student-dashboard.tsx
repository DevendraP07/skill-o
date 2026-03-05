import { eq } from "drizzle-orm";
import { FolderGit2, User, Wrench } from "lucide-react";
import { headers } from "next/headers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/server/better-auth";
import { db } from "@/server/db";
import { profiles, projects, skills } from "@/server/db/schema";

export default async function StudentDashboard() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) return null;

	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.userId, session.user.id),
	});

	let skillsCount = 0;
	let projectsCount = 0;
	let latestProjects: any[] = [];

	if (profile) {
		const skillsData = await db.query.skills.findMany({
			where: eq(skills.profileId, profile.id),
		});

		skillsCount = skillsData.length;

		const projectsData = await db.query.projects.findMany({
			where: eq(projects.profileId, profile.id),
			orderBy: (projects, { desc }) => [desc(projects.createdAt)],
		});

		projectsCount = projectsData.length;
		latestProjects = projectsData.slice(0, 3);
	}

	return (
		<div className="flex flex-col gap-6">
			{/* STATS */}

			<div className="grid gap-4 md:grid-cols-3">
				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Profile</CardTitle>
						<User className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">
							{profile ? "Completed" : "Incomplete"}
						</p>

						<p className="text-muted-foreground text-xs">
							{profile
								? "Your profile is ready"
								: "Create your profile to get started"}
						</p>
					</CardContent>
				</Card>

				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Skills</CardTitle>
						<Wrench className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">{skillsCount}</p>

						<p className="text-muted-foreground text-xs">skills added</p>
					</CardContent>
				</Card>

				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Projects</CardTitle>
						<FolderGit2 className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">{projectsCount}</p>

						<p className="text-muted-foreground text-xs">projects uploaded</p>
					</CardContent>
				</Card>
			</div>

			{/* LATEST PROJECTS */}

			<Card>
				<CardHeader>
					<CardTitle>Latest Projects</CardTitle>
				</CardHeader>

				<CardContent>
					{latestProjects.length === 0 && (
						<p className="text-muted-foreground text-sm">
							No projects uploaded yet.
						</p>
					)}

					<div className="grid gap-4 md:grid-cols-3">
						{latestProjects.map((project) => (
							<Card
								className="cursor-pointer transition hover:shadow-md"
								key={project.id}
							>
								<CardContent className="space-y-2 p-4">
									<p className="font-semibold">{project.title}</p>

									<p className="line-clamp-2 text-muted-foreground text-xs">
										{project.description}
									</p>

									<p className="text-muted-foreground text-xs">
										{project.techStack}
									</p>
								</CardContent>
							</Card>
						))}
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
