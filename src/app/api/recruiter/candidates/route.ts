import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { projects, skills } from "@/server/db/schema";

export async function GET() {
	const profilesData = await db.query.profiles.findMany();

	const candidates = await Promise.all(
		profilesData.map(async (profile) => {
			const skillsData = await db.query.skills.findMany({
				where: eq(skills.profileId, profile.id),
			});

			const projectsData = await db.query.projects.findMany({
				where: eq(projects.profileId, profile.id),
			});

			return {
				id: profile.id,
				name: profile.name,
				username: profile.username,
				title: profile.title,
				bio: profile.bio,
				image: profile.image,

				skills: skillsData.map((s) => s.name),

				projectsCount: projectsData.length,
			};
		}),
	);

	return Response.json(candidates);
}
