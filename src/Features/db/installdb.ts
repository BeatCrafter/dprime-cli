import { execa } from "execa";

export async function installdb(targetDir: string) {
    await execa(
        "npm",
        [
            "i",
            "drizzle-orm",
            "pg",
            "dotenv"
        ]
    ), {
        cwd: targetDir,
        stdio: "pipe"
    }
    await execa(
        "npm",
        [
            "i",
            "-D",
            "drizzle-kit",
            "@types/pg",
            "tsx"
        ],
    {
        cwd: targetDir,
        stdio: "pipe"
    }
)};