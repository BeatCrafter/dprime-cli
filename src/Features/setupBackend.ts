import { execa } from "execa";

export async function setupBackend(targetDir: string) {
    await execa(
    "npm",
    [
      "create",
      "-y",
      "hono@latest",
      ".",
      "--",
      "--template",
      "nodejs",
      "--install",
      "--pm",
      "npm",
    ],
    {
      cwd: targetDir,
      stdio: "pipe",
    }
  );
}