import { headers } from "next/headers";
import { auth } from "@/server/better-auth";
import ProjectsClient from "./projects-client";

export default async function ProjectsPage() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) {
		return <div className="p-10">Not authenticated</div>;
	}

	const user = {
		name: session.user.name,
		email: session.user.email,
	};

	const role = session.user.role;

	return <ProjectsClient role={role} user={user} />;
}
