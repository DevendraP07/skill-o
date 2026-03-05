import { headers } from "next/headers";
import { auth } from "@/server/better-auth";
import CandidatesClient from "./candidates-client";

export default async function CandidatesPage() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session?.user) {
		return <div className="p-10">Not authenticated</div>;
	}

	const res = await fetch("http://localhost:3000/api/recruiter/candidates", {
		cache: "no-store",
	});

	const candidates = await res.json();

	const user = {
		name: session.user.name,
		email: session.user.email,
	};

	const role = session.user.role;

	return <CandidatesClient candidates={candidates} role={role} user={user} />;
}
