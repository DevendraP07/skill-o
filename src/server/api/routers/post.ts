import { z } from "zod";

import {
	createTRPCRouter,
	protectedProcedure,
	publicProcedure,
} from "@/server/api/trpc";

import { projects } from "@/server/db/schema";

export const postRouter = createTRPCRouter({
	hello: publicProcedure
		.input(z.object({ text: z.string() }))
		.query(({ input }) => {
			return {
				greeting: `Hello ${input.text}`,
			};
		}),

	create: protectedProcedure
		.input(
			z.object({
				profileId: z.string(),
				title: z.string().min(1),
				description: z.string().min(1),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			await ctx.db.insert(projects).values({
				profileId: input.profileId,
				title: input.title,
				description: input.description,
			});
		}),

	getLatest: protectedProcedure.query(async ({ ctx }) => {
		const project = await ctx.db.query.projects.findFirst({
			orderBy: (projects, { desc }) => [desc(projects.createdAt)],
		});

		return project ?? null;
	}),

	getSecretMessage: protectedProcedure.query(() => {
		return "you can now see this secret message!";
	}),
});
