import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { findProjectRoot } from "./DirDetector.js";
import { type ProjectManifest } from "../create/ProjectManifest.js";

export async function readDetectedManifest(): Promise<ProjectManifest | null> {
  const projectRoot = findProjectRoot();

  if (!projectRoot) {
    return null;
  }

  const manifestPath = resolve(projectRoot, "project.json");
  const raw = await readFile(manifestPath, "utf-8");

  return JSON.parse(raw) as ProjectManifest;
}