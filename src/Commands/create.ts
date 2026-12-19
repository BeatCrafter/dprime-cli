import { Command } from "commander";
import { mkdir } from "node:fs/promises"
import { resolve } from "node:path";
import { setupFrontend } from "../Features/setupFrontend.js";

interface CreateOptions {
  frontend?: boolean;
  all?: boolean;
}

export const createCommand = new Command("create")
    .description("Generate new project")
    .argument("<name>", "Name of the project")
    .option("-f, --frontend", "Init Vite")
    .option("--all", "Use all technologies")
    .action(async (name:string, options: CreateOptions) => {
        const targetDir = resolve(process.cwd(), name);
        await mkdir(targetDir, {recursive: true});
        
        const steps: Array<{label: string; run: () => Promise<void> }> = [];

        if (options.frontend || options.all) steps.push({label: "Frontend", run: () => setupFrontend(targetDir)});
        
        for (const step of steps) {
            console.log(`Starte: ${step.label}`);
            await step.run();
        }
    });