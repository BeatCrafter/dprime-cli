import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export async function addDrizzleConfigToTsconfigExclude(targetDir: string) {
    const tsconfigPath = join(targetDir, "tsconfig.json");
    const raw = await readFile(tsconfigPath, "utf-8");
    const parsed = JSON.parse(raw) as { exclude?: string[] };

    const exclude = Array.isArray(parsed.exclude) ? parsed.exclude : ["node_modules"];
    if (!exclude.includes("drizzle.config.ts")) {
    exclude.push("drizzle.config.ts");
    }

    parsed.exclude = exclude;
    await writeFile(tsconfigPath, JSON.stringify(parsed, null, 2) + "\n", "utf-8");
}