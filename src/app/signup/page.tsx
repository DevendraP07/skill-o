"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function SignupPage() {
	const router = useRouter();

	const [form, setForm] = useState({
		name: "",
		email: "",
		password: "",
		role: "student",
	});

	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		setLoading(true);
		setError("");

		const res = await fetch("/api/auth/sign-up/email", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(form),
		});

		const data = await res.json();

		setLoading(false);

		if (res.ok) {
			router.push("/login");
			return;
		}

		if (data?.message?.toLowerCase().includes("already")) {
			setError("User with this email already exists.");
		} else {
			setError("Signup failed. Please try again.");
		}
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle className="text-center text-2xl">
						Create Your Account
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
							onChange={(e) => setForm({ ...form, name: e.target.value })}
							placeholder="Full Name"
							required
						/>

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

						<Select
							defaultValue="student"
							onValueChange={(value) => setForm({ ...form, role: value })}
						>
							<SelectTrigger>
								<SelectValue placeholder="Select role" />
							</SelectTrigger>

							<SelectContent>
								<SelectItem value="student">Student / Job Seeker</SelectItem>
								<SelectItem value="recruiter">Recruiter</SelectItem>
							</SelectContent>
						</Select>

						<Button className="w-full" disabled={loading}>
							{loading ? "Creating account..." : "Sign Up"}
						</Button>
					</form>

					<p className="text-center text-muted-foreground text-sm">
						Already have an account?{" "}
						<Link className="text-primary underline" href="/login">
							Login
						</Link>
					</p>
				</CardContent>
			</Card>
		</main>
	);
}
