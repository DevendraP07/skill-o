import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/server/better-auth";
import { db } from "@/server/db";
import { profiles } from "@/server/db/schema";

export async function GET() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.userId, session.user.id),
	});

	return NextResponse.json(profile ?? {});
}

export async function POST(req: Request) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const body = await req.json();

	const existing = await db.query.profiles.findFirst({
		where: eq(profiles.userId, session.user.id),
	});

	if (existing) {
		return NextResponse.json(
			{ error: "Profile already exists" },
			{ status: 400 },
		);
	}

	const profile = await db
		.insert(profiles)
		.values({
			userId: session.user.id,
			username: body.username,
			name: body.name,
			title: body.title,
			bio: body.bio,
			image: body.image,
		})
		.returning();

	return NextResponse.json(profile[0]);
}

export async function PUT(req: Request) {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const body = await req.json();

	const updated = await db
		.update(profiles)
		.set({
			username: body.username,
			name: body.name,
			title: body.title,
			bio: body.bio,
			image: body.image,
		})
		.where(eq(profiles.userId, session.user.id))
		.returning();

	return NextResponse.json(updated[0]);
}
