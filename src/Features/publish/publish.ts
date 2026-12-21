import { execa } from "execa";
import * as p from "@clack/prompts"

export interface PublishOptions {
    major?: boolean;
    minor?: boolean;
    patch?: boolean;
    none?: boolean;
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

async function isLoggedIn(targetDir: string): Promise<boolean> {
    const s = p.spinner();
    
    s.start("Checking if login is required")

    const result = await execa("npm", ["whoami"], {
        cwd: targetDir,
        reject: false, // wirft bei Exit-Code != 0 keinen Error, sondern gibt result zurück
    });

    // Bei Erfolg steht der Username in result.stdout, bei fehlendem Login ist exitCode !== 0 (401)
    if (result.exitCode === 0) {
        const username = result.stdout.trim();
        s.stop("Login requirement checked");
        return Boolean(username);
    }
    
    s.stop("Login requirement checked");

    return false;
}

async function Login(targetDir: string, loginNeed: Promise<boolean>) {
    if (await loginNeed) {
        p.log.message("Login required");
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
        await Login(targetDir, isLoggedIn(targetDir));
        await publish(targetDir);

        p.outro("Successfully published your project to npm!")
}