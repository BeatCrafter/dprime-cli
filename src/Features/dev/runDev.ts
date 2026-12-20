import { execa } from "execa";
import { devCommand } from "../../Commands/dev.js";

export async function runDev(targetDir: string) {

    await execa(
        "npm",
        [
            "run",
            "dev"
        ],
        {
            cwd: targetDir,
            stdio: "inherit"
        }
    );
}

devCommand.command("dev")
    .description("Start dev mode")
    .action(async () => {
        runDev(process.cwd());
    });