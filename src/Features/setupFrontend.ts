import { execa } from "execa";

export async function setupFrontend(targetDir: string) {
    await execa(
    "npm",
    [
      "create",
      "-y",
      "vite@latest",
      ".",
      "--",
      "--template",
      "react-ts",
      "--eslint",
      "--devtools",
      "--no-immediate",
    ],
    {
      cwd: targetDir,
      stdio: "inherit",
    }
  );
}