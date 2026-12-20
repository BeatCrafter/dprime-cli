import { Command } from "commander";
import { mkdir } from "node:fs/promises"
import { resolve } from "node:path";
import * as p from "@clack/prompts";
import { setupFrontend } from "../Features/setupFrontend.js";
import { setupBackend } from "../Features/setupBackend.js";

type FeatureKey = "frontend" | "backend";

type FeatureType = "init" | "install"

interface FeatureConfig {
  key: FeatureKey;
  shortFlag: string;
  description: string;
  label: string;
  subDir: string;
  type: FeatureType;
  run: (targetDir: string) => Promise<void>;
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
];

type CreateOptions = {
  all?: boolean;
} & Partial<Record<FeatureKey, boolean>>;

export const createCommand = new Command("create")
    .description("Generate new project")
    .argument("<name>", "Name of the project")
    .option("--all", "Use all technologies");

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
        
        // Welche Features wurden per Flag gewählt?
        let selectedKeys: FeatureKey[] = options.all
            ? FEATURES.map((f) => f.key)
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
            if (feature.type === "init") {
                s.start(`Initalize: ${feature.label}`);
            }
            else if (feature.type === "install") {
                s.start(`Installing: ${feature.label}`);
            }
            
            try {
                const featureDir = feature.subDir
                ? resolve(targetDir, feature.subDir)
                : targetDir;

                await mkdir(featureDir, { recursive: true });
                await feature.run(featureDir);

                if (feature.type === "init") {
                    s.stop(`${feature.label} initialized successfully`);
                }
                else if (feature.type === "install") {
                    s.stop(`${feature.label} installed successfully`);
                }
            } catch (error) {
                if (feature.type === "init") {
                    s.stop(`Error while initializing ${feature.label}`);
                }
                else if (feature.type === "install") {
                    s.stop(`Error while installing ${feature.label}`);
                }
                p.log.error(error instanceof Error ? error.message : String(error));
                p.outro("Setup canceled");
                process.exit(1);
            }
        }

        p.outro(`Finished! Your project is located at ${targetDir}`)
    });