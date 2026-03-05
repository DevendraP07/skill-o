"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
	const router = useRouter();

	const [form, setForm] = useState({
		email: "",
		password: "",
	});

	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		setLoading(true);
		setError("");

		const res = await fetch("/api/auth/sign-in/email", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(form),
		});

		setLoading(false);

		if (res.ok) {
			router.push("/dashboard");
		} else {
			setError("Invalid email or password");
		}
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle className="text-center text-2xl">
						Login to Skillo
					</CardTitle>
				</CardHeader>

				<CardContent className="space-y-5">
					{error && (
						<div className="rounded-md border border-red-200 bg-red-50 p-3 text-red-600 text-sm">
							{error}
						</div>
					)}

					<form className="space-y-4" onSubmit={handleSubmit}>
						<Input
							onChange={(e) => setForm({ ...form, email: e.target.value })}
							placeholder="Email"
							required
							type="email"
						/>

						<Input
							onChange={(e) => setForm({ ...form, password: e.target.value })}
							placeholder="Password"
							required
							type="password"
						/>

						<Button className="w-full" disabled={loading}>
							{loading ? "Logging in..." : "Login"}
						</Button>
					</form>

					<p className="text-center text-muted-foreground text-sm">
						Don't have an account?{" "}
						<Link className="text-primary underline" href="/signup">
							Sign up
						</Link>
					</p>
				</CardContent>
			</Card>
		</main>
	);
}
