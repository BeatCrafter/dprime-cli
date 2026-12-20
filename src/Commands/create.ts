import { Command } from "commander";
import { mkdir } from "node:fs/promises"
import { resolve } from "node:path";
import * as p from "@clack/prompts";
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

        if (options.frontend || options.all) steps.push({label: "Vite", run: () => setupFrontend(targetDir)});

        const s = p.spinner();

        for (const step of steps) {
            s.start(`Starte: ${step.label}`);
            try {
                await step.run();
                s.stop(`${step.label} initalized successfull`);
            } catch (error) {
                s.stop(`Error by inizalizing ${step.label}`);
                p.log.error(error instanceof Error ? error.message : String(error));
                p.outro("Setup canceled");
                process.exit(1);
            }
        }

        p.outro(`Finished! Your project is located at ${targetDir}`)
    });