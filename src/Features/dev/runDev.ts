import { execa } from "execa";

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