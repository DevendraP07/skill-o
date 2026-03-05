import { eq } from "drizzle-orm";
import { db } from "@/server/db";
import { skills } from "@/server/db/schema";

export async function PUT(
	req: Request,
	context: { params: Promise<{ id: string }> },
) {
	const { id } = await context.params;
	const body = await req.json();

	const updated = await db
		.update(skills)
		.set({
			name: body.name,
			category: body.category,
			level: body.level,
		})
		.where(eq(skills.id, id))
		.returning();

	return Response.json(updated[0]);
}

export async function DELETE(
	_req: Request,
	context: { params: Promise<{ id: string }> },
) {
	const { id } = await context.params;

	await db.delete(skills).where(eq(skills.id, id));

	return Response.json({ success: true });
}
