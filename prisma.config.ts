import { definePrismaConfig } from "@prisma/cli-engine";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { env } from "@/env";

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/schema.prisma",
    db: {
      connection: env.DATABASE_URL,
    },
    migrations: {
      dir: "./generated/migrations",
    },
  }),
});
