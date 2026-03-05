import { eq } from "drizzle-orm";
import { auth } from "@/server/better-auth";
import { db } from "@/server/db";
import { profiles, projects } from "@/server/db/schema";

export async function GET(req: Request) {
	const session = await auth.api.getSession({
		headers: req.headers,
	});

	if (!session?.user) {
		return Response.json({ error: "Unauthorized" }, { status: 401 });
	}

	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.userId, session.user.id),
	});

	if (!profile) return Response.json([]);

	const data = await db.query.projects.findMany({
		where: eq(projects.profileId, profile.id),
	});

	return Response.json(data);
}

export async function POST(req: Request) {
	const session = await auth.api.getSession({
		headers: req.headers,
	});

	if (!session?.user) {
		return Response.json({ error: "Unauthorized" }, { status: 401 });
	}

	const body = await req.json();

	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.userId, session.user.id),
	});

	if (!profile) {
		return Response.json({ error: "Profile required" }, { status: 400 });
	}

	const created = await db
		.insert(projects)
		.values({
			profileId: profile.id,
			title: body.title,
			description: body.description,
			techStack: body.techStack,
			githubUrl: body.githubUrl,
			liveUrl: body.liveUrl,
			image: body.image,
		})
		.returning();

	return Response.json(created[0]);
}
