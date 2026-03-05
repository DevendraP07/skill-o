import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { profiles, projects, skills, user } from "@/server/db/schema";

export async function GET(
	_req: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;

	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.id, id),
	});

	if (!profile) {
		return Response.json({ error: "Candidate not found" }, { status: 404 });
	}

	/* fetch email from user table */

	const userData = await db.query.user.findFirst({
		where: eq(user.id, profile.userId),
	});

	const skillsData = await db.query.skills.findMany({
		where: eq(skills.profileId, profile.id),
	});

	const projectsData = await db.query.projects.findMany({
		where: eq(projects.profileId, profile.id),
	});

	return Response.json({
		profile: {
			...profile,
			email: userData?.email ?? null,
		},
		skills: skillsData,
		projects: projectsData,
	});
}
