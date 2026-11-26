import { createTRPCRouter } from "@/trpc/init";

// Routers
import { helloRouter } from "@/trpc/routers/hello";

export const appRouter = createTRPCRouter({
  helloworld: helloRouter,
});

export type AppRouter = typeof appRouter;
