import { resolve } from "node:path";
import { mkdir } from "node:fs/promises";
import * as p from "@clack/prompts"
import { testCreate } from "../Features/cli-dev/testCreate.js";
import { testDev } from "../Features/cli-dev/testDev.js";
import { findProjectRoot } from "./detection/DirDetector.js";

export async function intro(targetDir: string) {
    const s = p.spinner();
    p.intro("Start CLI tests");
    s.start("Create CliTest directory");
    await mkdir(targetDir, { recursive: true });
    s.stop("CliTest directory created");
}

export async function testCreateFn(targetDir: string) {
    const s = p.spinner();
    s.start("Testing all create commands");
    await testCreate(targetDir);
    s.stop("Successfully tested all create commands");
}

export async function testDevFn(targetDir: string) {
    const s = p.spinner();
    s.start("Testing all dev commands");
    await testDev(targetDir);
    s.stop("Successfully tested all dev commands");
}

export function checkExistingProject(targetDir: string) {
    const existing = findProjectRoot(targetDir);

    if (existing) {
        p.log.info(`Existing project detected at: ${existing}`);
    } else {
        p.log.warn("No existing project detected");
    }
}

export async function testAll(targetDir: string) {
    p.log.step("Testing all commands");
    await testCreateFn(targetDir);
    checkExistingProject(targetDir);
    await testDevFn(resolve(targetDir, "dev-tests"));
    //more Commands
    p.outro("Successfully tested all commands");
}