import { execa } from "execa";

export async function testCreate(targetDir: string) {
    await execa (
        "dprime",
        [
            "create",
            "test-full-stack",
            "--all"
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )

    await execa (
        "dprime",
        [
            "create",
            "test-cli",
            "-c"
        ],
        {
            cwd: targetDir,
            stdio: "pipe"
        }
    )   
}