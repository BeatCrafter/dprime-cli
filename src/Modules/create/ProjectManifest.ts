import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { type FeatureKey } from "./FEATURES.js";

export type FrontendManifest = {
  framework: string;
  library: string;
  integrations: Record<string, unknown>;
};

export type BackendManifest = {
  framework: string;
  database?: string;
  orm?: string;
  integrations: Record<string, unknown>;
};

export type ProjectFeaturesManifest = {
  frontend?: FrontendManifest;
  backend?: BackendManifest;
  database?: Record<string, unknown>;
  cli?: Record<string, unknown>;
};

export type ProjectManifest = {
  name: string;
  version: number;
  author: string;
  features: ProjectFeaturesManifest;
};

export function buildProjectManifest(
  projectName: string,
  selectedKeys: FeatureKey[]
): ProjectManifest {
  const features: ProjectFeaturesManifest = {};

  if (selectedKeys.includes("frontend")) {
    features.frontend = {
      framework: "Vite",
      library: "React",
      integrations: {},
    };
  }

  if (selectedKeys.includes("backend")) {
    features.backend = {
      framework: "Hono",
      ...(selectedKeys.includes("database")
        ? { database: "PostgreSQL", orm: "Drizzle" }
        : {}),
      integrations: {},
    };
  }

  if (selectedKeys.includes("database")) {
    features.database = {};
  }

  if (selectedKeys.includes("cli")) {
    features.cli = {};
  }

  return {
    name: projectName,
    version: 1,
    author: "",
    features,
  };
}

export async function writeProjectManifest(
  targetDir: string,
  projectName: string,
  selectedKeys: FeatureKey[]
): Promise<void> {
  await mkdir(targetDir, { recursive: true });
  const manifest = buildProjectManifest(projectName, selectedKeys);

  await writeFile(
    resolve(targetDir, "project.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf-8"
  );
}