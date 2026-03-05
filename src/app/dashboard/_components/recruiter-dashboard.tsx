import { FolderGit2, Users, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/server/db";

export default async function RecruiterDashboard() {
	const candidates = await db.query.profiles.findMany();

	const skillsData = await db.query.skills.findMany();

	const projectsData = await db.query.projects.findMany();

	const recentCandidates = candidates.slice(0, 5);

	return (
		<div className="flex flex-col gap-6">
			{/* STATS */}

			<div className="grid gap-4 md:grid-cols-3">
				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Candidates</CardTitle>
						<Users className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">{candidates.length}</p>

						<p className="text-muted-foreground text-xs">
							registered candidates
						</p>
					</CardContent>
				</Card>

				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Skills</CardTitle>
						<Wrench className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">{skillsData.length}</p>

						<p className="text-muted-foreground text-xs">
							skills listed by candidates
						</p>
					</CardContent>
				</Card>

				<Card className="transition hover:shadow-lg">
					<CardHeader className="flex flex-row items-center justify-between pb-2">
						<CardTitle className="font-medium text-sm">Projects</CardTitle>
						<FolderGit2 className="h-4 w-4 text-muted-foreground" />
					</CardHeader>

					<CardContent>
						<p className="font-bold text-2xl">{projectsData.length}</p>

						<p className="text-muted-foreground text-xs">projects uploaded</p>
					</CardContent>
				</Card>
			</div>

			{/* RECENT CANDIDATES */}

			<Card>
				<CardHeader>
					<CardTitle>Recent Candidates</CardTitle>
				</CardHeader>

				<CardContent className="space-y-3">
					{recentCandidates.length === 0 && (
						<p className="text-muted-foreground text-sm">
							No candidates registered yet
						</p>
					)}

					{recentCandidates.map((candidate) => (
						<div
							className="flex items-center justify-between rounded-lg border p-3 transition hover:bg-muted"
							key={candidate.id}
						>
							<div>
								<p className="font-medium">{candidate.name}</p>

								<p className="text-muted-foreground text-xs">
									{candidate.title}
								</p>
							</div>
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
