import { execa } from "execa";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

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

  await writeFile(resolve(targetDir, ".gitignore"), `node_modules
dist
.env
`
)
}