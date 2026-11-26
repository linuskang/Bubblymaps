import { createEnv } from "@t3-oss/env-nextjs";
import * as z from "zod";
import "dotenv/config";

export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
  },
  experimental__runtimeEnv: process.env,
});
