import { execa } from "execa";
import { devCommand } from "../../Commands/dev.js";
import * as p from "@clack/prompts"
import { stderr } from "node:process";

export interface DevOptions {
    major?: boolean;
    minor?: boolean;
    patch?: boolean;
}

async function buildProject(targetDir: string) {
    const s = p.spinner();

    s.start("Building project");
    await execa(
        "npm",
        [
            "run",
            "build"
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )
    s.stop("Built project successfully!");
}

async function versionUpdate(targetDir: string, options:DevOptions) {
    const s = p.spinner();

    const bump = options.major 
        ? "major"
        : options.minor
            ? "minor"
            : options.patch
                ? "patch"
                : null;
    
    if (!bump) {
        p.log.info("No version flag provided - skipping version update.")
        return;
    }

    s.start("Actualize projectversion");

    await execa(
        "npm",
        [
            "version",
            bump
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )

    s.stop("Successfully updated project version!")
}

async function publish(targetDir: string) {
    p.log.step("Starting npm publish...");

    await execa(
        "npm", 
        ["publish"], 
        {
            cwd: targetDir,
            stdio: "inherit",
        }
    );

    p.log.success("Published successfully!");
}

export async function runPublish(targetDir: string, options: DevOptions) {
    p.intro("Start publishing process")

        await buildProject(targetDir);
        await versionUpdate(targetDir, options);
        await publish(targetDir);

        p.outro("Successfully published your project to npm!")
}