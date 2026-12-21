import { Command } from "commander";
import { mkdir } from "node:fs/promises"
import { resolve } from "node:path";
import * as p from "@clack/prompts";
import { setupFrontend } from "../Features/create/setupFrontend.js";
import { setupBackend } from "../Features/create/setupBackend.js";
import { installdb } from "../Features/create/db/installdb.js";
import { setupdb } from "../Features/create/db/setupdb.js";
import { installCLI } from "../Features/create/cli/installCLI.js";
import { setupCLI } from "../Features/create/cli/setupCLI.js";

type FeatureKey = "frontend" | "backend" | "database" | "cli";
type FeatureType = "init" | "install";
type StepFn = (targetDir: string) => Promise<void>;

interface FeatureConfig {
  key: FeatureKey;
  shortFlag: string;
  description: string;
  label: string;
  subDir: string;
  type: FeatureType | FeatureType[];
  run: StepFn | StepFn[];
}


const FEATURES: FeatureConfig[] = [
  {
    key: "frontend",
    shortFlag: "f",
    description: "Init Vite",
    label: "Vite",
    subDir: "frontend",
    type: "init",
    run: setupFrontend,
  },
  {
    key: "backend",
    shortFlag: "b",
    description: "Init Hono",
    label: "Hono",
    subDir: "backend",
    type: "init",
    run: setupBackend,
  },
  {
    key: "database",
    shortFlag: "p",
    description: "Initialize pg database",
    label: "Drizzle + PostgreSQL",
    subDir: "backend",
    type: ["install", "init"],
    run: [installdb, setupdb],
  },
  {
    key: "cli",
    shortFlag: "c",
    description: "Create a new CLI",
    label: "CLI",
    subDir: ".",
    type: ["install", "init"],
    run: [installCLI, setupCLI]
  }
];

export type CreateOptions = {
  all?: boolean;
} & Partial<Record<FeatureKey, boolean>>;

export const createCommand = new Command("create")
    .description("Generate new project")
    .argument("<name>", "Name of the project")
    .option("-a, --all", "Use all technologies");

    for (const feature of FEATURES) {
        createCommand.option(
            `-${feature.shortFlag}, --${feature.key}`, 
            feature.description
        )
    }
    createCommand.action(async (name:string, options: CreateOptions) => {
        p.intro(`Create ${name}`)

        const targetDir = resolve(process.cwd(), name);
        await mkdir(targetDir, {recursive: true});
        
        const ALL_PROJECT_FEATURES = FEATURES.filter((f) => f.key !== "cli");

        // Welche Features wurden per Flag gewählt?
        let selectedKeys: FeatureKey[] = options.cli
        ? ["cli"]
        : options.all
            ? ALL_PROJECT_FEATURES.map((f) => f.key)
            : FEATURES.filter((f) => options[f.key]).map((f) => f.key);

        if (selectedKeys.length === 0) {
        const selected = await p.multiselect<FeatureKey>({
        message: "Which features do you want to add?",
        options: FEATURES.map((f) => ({
            value: f.key,
            label: f.label,
            hint: f.description,
        })),
        required: false,
        });

        if (p.isCancel(selected)) {
            p.cancel("Setup canceled.");
            process.exit(0);
        }

        selectedKeys = selected;
        }

        const toRun = FEATURES.filter((f) => selectedKeys.includes(f.key));
        
        const s = p.spinner();

        for (const feature of toRun) {
            
            const steps = Array.isArray(feature.run) ? feature.run : [feature.run];
            const types = Array.isArray(feature.type) ? feature.type : [feature.type];
                
            for (let i = 0; i < steps.length; i++) {
                const step = steps[i];
                const stepType = types[i] ?? types[0];
            if (!step) continue;
                    
            if (stepType === "init") {
                s.start(`Initialize: ${feature.label}`);
            }
            else if (stepType === "install") {
                s.start(`Installing: ${feature.label}`);
            }
                
            try {
                const featureDir = feature.subDir
                ? resolve(targetDir, feature.subDir)
                : targetDir;

                await mkdir(featureDir, { recursive: true });
                await step(featureDir);

                if (stepType === "init") {
                    s.stop(`${feature.label} initialized successfully`);
                }
                else if (stepType === "install") {
                    s.stop(`${feature.label} installed successfully`);
                }
            } catch (error) {
                if (stepType === "init") {
                    s.stop(`Error while initializing ${feature.label}`);
                }
                else if (stepType === "install") {
                    s.stop(`Error while installing ${feature.label}`);
                }
                p.log.error(error instanceof Error ? error.message : String(error));
                p.outro("Setup canceled");
                process.exit(1);
            }
        }

    }
    p.outro(`Finished! Your project is located at ${targetDir}`)
}
);