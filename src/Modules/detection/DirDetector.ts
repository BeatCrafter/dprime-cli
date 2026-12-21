import { existsSync } from "node:fs";
import { dirname, parse, resolve } from "node:path";
import * as p from "@clack/prompts"

export function findProjectRoot(startDir: string = process.cwd()): string | null {
    let currentDir = resolve(startDir);
    const { root } = parse(currentDir);

    const s = p.spinner();

    s.start("Searching project.json");

    while (true) {
        const manifestPath = resolve(currentDir, "project.json");

        if (existsSync(manifestPath)) {
            s.stop("Found project.json");
            return currentDir;
        }

        if (currentDir === root) {
            s.stop("Did not find project.json.")
            p.log.info("You are possibly not in your project directory. Check your current directory location.");
            return null;
        }

        currentDir = dirname(currentDir);
    }
}