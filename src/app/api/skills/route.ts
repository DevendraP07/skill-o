import { eq } from "drizzle-orm";
import { auth } from "@/server/better-auth";
import { db } from "@/server/db";
import { profiles, skills } from "@/server/db/schema";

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

	const data = await db.query.skills.findMany({
		where: eq(skills.profileId, profile.id),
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

	/* FRONTEND SENDS ARRAY OF SKILLS */

	const rows = body.map((skill: any) => ({
		profileId: profile.id,
		name: skill.name,
		category: skill.category,
		level: skill.level,
	}));

	await db.insert(skills).values(rows);

	return Response.json({ success: true });
}
