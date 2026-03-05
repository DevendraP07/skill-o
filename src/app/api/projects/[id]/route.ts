import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { projects } from "@/server/db/schema";

export async function PUT(
	req: Request,
	context: { params: Promise<{ id: string }> },
) {
	const { id } = await context.params;

	const body = await req.json();

	const updated = await db
		.update(projects)
		.set({
			title: body.title,
			description: body.description,
			techStack: body.techStack,
			githubUrl: body.githubUrl,
			liveUrl: body.liveUrl,
			image: body.image,
		})
		.where(eq(projects.id, id))
		.returning();

	return Response.json(updated[0]);
}

export async function DELETE(
	_req: Request,
	context: { params: Promise<{ id: string }> },
) {
	const { id } = await context.params;

	await db.delete(projects).where(eq(projects.id, id));

	return Response.json({ success: true });
}
