import { execa } from "execa";
import * as p from "@clack/prompts"

export interface PublishOptions {
    major?: boolean;
    minor?: boolean;
    patch?: boolean;
    none?: boolean;
    login?: boolean;
}

type BumpType = "major" | "minor" | "patch" | "none";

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

async function versionUpdate(targetDir: string, options: PublishOptions) {
  let bump: BumpType | null = options.major
    ? "major"
    : options.minor
      ? "minor"
      : options.patch
        ? "patch"
        : options.none
          ? "none"
          : null;
    
    if (!bump) {
        const selected = await p.select<BumpType>({
      message: "Select version update type:",
      options: [
        { value: "patch", label: "Patch", hint: "Bugfixes (0.0.x)" },
        { value: "minor", label: "Minor", hint: "New features (0.x.0)" },
        { value: "major", label: "Major", hint: "Breaking changes (x.0.0)" },
        { value: "none", label: "Skip", hint: "Keep current version" },
      ]
    })

        if (p.isCancel(selected)) {
        p.cancel("Publish cancelled.");
        process.exit(0);
        }

        bump = selected;

    }

    if (bump !== "none") {
        const s = p.spinner();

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
    } else {
        p.log.step("No version update selected - skip");
    }
}

async function Login(targetDir: string, options: PublishOptions) {
    const s = p.spinner();

    s.start("Checking if need to login")

    if (options.login) {
        s.stop("Login requirement checked");
        p.log.step("Start login process");

        await execa(
            "npm",
            [ "login" ],
            {
                cwd: targetDir,
                stdio: "inherit"
            }
        )

        p.log.message("Finished login process")
    }

    else {
        s.stop("Login requirement checked");
        p.log.message("No login needed")
    }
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

export async function runPublish(targetDir: string, options: PublishOptions) {
    p.intro("Start publishing process")

        await buildProject(targetDir);
        await versionUpdate(targetDir, options);
        await Login(targetDir, options);
        await publish(targetDir);

        p.outro("Successfully published your project to npm!")
}