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
            stdio: "inherit"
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
            stdio: "inherit"
        }
    )   
}