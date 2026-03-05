import { headers } from "next/headers";
import { auth } from "@/server/better-auth";
import ProfileClient from "./profile-client";

export default async function ProfilePage() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	return (
		<ProfileClient
			role={session?.user?.role ?? "student"}
			user={{
				name: session?.user?.name ?? "",
				email: session?.user?.email ?? "",
			}}
		/>
	);
}
