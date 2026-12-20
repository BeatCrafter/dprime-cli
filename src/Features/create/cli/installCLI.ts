import { execa } from "execa";

export async function installCLI(targetDir: string) {
    await execa(
        "npm",
        [
            "i",
            "@clack/prompts",
            "commander",
            "execa"
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )

    await execa(
        "npm",
        [
            "i",
            "-D",
            "@types/node",
            "tsup",
            "typescript"
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )
}