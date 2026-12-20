import { execa } from "execa";
import { devCommand } from "../../Commands/dev.js";
import * as p from "@clack/prompts";

export async function runBuild(targetDir: string = process.cwd()) {
    const s = p.spinner();
    s.start("Building Project");

    await execa(
        "npm", 
        [
            "run",
            "build"
        ],
        {
            cwd: targetDir,
            stdio: "pipe",
        }
    );

    s.stop("Successfully built project");
}

devCommand
  .command("build")
  .description("Build project")
  .action(async () => {
    await runBuild(process.cwd());
  });