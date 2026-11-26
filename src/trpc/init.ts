import { initTRPC } from "@trpc/server";
import { db } from "@/prisma/db";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  const user = null; // future w/ better-auth

  return {
    headers: opts.headers,
    db,
    user,
  };
};

const t = initTRPC
  .context<Awaited<ReturnType<typeof createTRPCContext>>>()
  .create();

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const publicProcedure = t.procedure;
