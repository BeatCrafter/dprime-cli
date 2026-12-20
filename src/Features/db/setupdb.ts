import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

export async function setupdb(targetDir: string) {
    const dbDir = resolve(targetDir, "src/db");
    await mkdir(dbDir, { recursive:true });

    await writeFile(
    resolve(dbDir, "schema.ts"),
    `import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

    export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    });
    `
    )

    await writeFile(
    resolve(dbDir, "index.ts"),
    `import "dotenv/config";
    import { drizzle } from "drizzle-orm/node-postgres";
    import * as schema from "./schema.js";

    export const db = drizzle(process.env.DATABASE_URL!, { schema });
    `
    );

    await writeFile(
    resolve(targetDir, "drizzle.config.ts"),
    `import "dotenv/config";
    import { defineConfig } from "drizzle-kit";

    export default defineConfig({
    out: "./drizzle",
    schema: "./src/db/schema.ts",
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    });
    `
    );

    await writeFile(
    resolve(targetDir, "docker-compose.yaml"),
    `services:
    postgres:
        image: postgres:17-alpine
        container_name: dprime-postgres
        restart: unless-stopped
        environment:
            POSTGRES_USER: dprime
            POSTGRES_PASSWORD: secret
            POSTGRES_DB: app_db
            ports:
                - "5432:5432"
            volumes:
                - pgdata:/var/lib/postgresql/data

    volumes:
        pgdata:
    `
  );

    const envContent =
        "DATABASE_URL=postgresql://dprime:secret@localhost:5432/app_db\n";
    await writeFile(resolve(targetDir, ".env"), envContent);
    await writeFile(resolve(targetDir, ".env.example"), envContent);
}
