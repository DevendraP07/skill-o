import { headers } from "next/headers";
import { auth } from "@/server/better-auth";
import CandidateProfileClient from "./profile-client";

export default async function CandidateProfilePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) {
		return <div className="p-10">Not authenticated</div>;
	}

	const res = await fetch(
		`http://localhost:3000/api/recruiter/candidates/${id}`,
		{
			cache: "no-store",
		},
	);

	const data = await res.json();

	const user = {
		name: session.user.name,
		email: session.user.email,
	};

	const role = session.user.role;

	return (
		<CandidateProfileClient
			profile={data.profile}
			projects={data.projects}
			role={role}
			skills={data.skills}
			user={user}
		/>
	);
}
