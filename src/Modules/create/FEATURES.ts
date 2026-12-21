import { setupFrontend } from "../../Features/create/setupFrontend.js";
import { setupBackend } from "../../Features/create/setupBackend.js";
import { installdb } from "../../Features/create/db/installdb.js";
import { setupdb } from "../../Features/create/db/setupdb.js";
import { installCLI } from "../../Features/create/cli/installCLI.js";
import { setupCLI } from "../../Features/create/cli/setupCLI.js";

export type FeatureKey = "frontend" | "backend" | "database" | "cli";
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

export const FEATURES: FeatureConfig[] = [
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