"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
	return (
		<main className="min-h-screen bg-background text-foreground">
			{/* Hero Section */}
			<section className="mx-auto flex max-w-6xl flex-col items-center justify-center px-6 py-28 text-center">
				<h1 className="font-bold text-5xl tracking-tight">
					Build Your <span className="text-primary">Skill Portfolio</span>
				</h1>

				<p className="mt-6 max-w-2xl text-lg text-muted-foreground">
					Showcase your skills, projects, and achievements in a professional
					developer portfolio. Get discovered by recruiters and grow your
					career.
				</p>

				<div className="mt-10 flex gap-4">
					<Link href="/signup">
						<Button size="lg">Create Portfolio</Button>
					</Link>

					<Link href="/login">
						<Button size="lg" variant="outline">
							Login
						</Button>
					</Link>
				</div>
			</section>

			{/* Features */}
			<section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 pb-24 md:grid-cols-3">
				<Card>
					<CardContent className="p-6 text-center">
						<h3 className="font-semibold text-xl">Showcase Skills</h3>
						<p className="mt-2 text-muted-foreground text-sm">
							Organize your technical skills and highlight your expertise.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6 text-center">
						<h3 className="font-semibold text-xl">Display Projects</h3>
						<p className="mt-2 text-muted-foreground text-sm">
							Upload projects with GitHub links, previews and descriptions.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6 text-center">
						<h3 className="font-semibold text-xl">Get Discovered</h3>
						<p className="mt-2 text-muted-foreground text-sm">
							Recruiters can explore your portfolio and find your talent.
						</p>
					</CardContent>
				</Card>
			</section>

			{/* Footer */}
			<footer className="border-t py-6 text-center text-muted-foreground text-sm">
				© {new Date().getFullYear()} Skillo — Developer Portfolio Platform
			</footer>
		</main>
	);
}
