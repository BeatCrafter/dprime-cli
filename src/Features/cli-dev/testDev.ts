import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { execa } from "execa";

export async function testDev(targetDir: string) {
  await mkdir(targetDir, { recursive: true });

  await writeFile(
    resolve(targetDir, "package.json"),`{
    "name": "test-package",
    "version": "1.1.1",
    "description": "Just a dummy",
    "scripts": {
        "build": "node -e \"console.log('dummy build ok')\"",
        "dev": "node -e \"console.log('dummy dev ok')\""
    }
  }`)

  // 1. Build testen
  await execa(
    "dprime",
    [
        "dev",
        "build"
    ],
    {
        cwd: targetDir,
        stdio: "pipe"
    }
  );

  await execa(
    "dprime",
    [
        "dev",
        "run"
    ],
    {
        cwd: targetDir,
        stdio: "pipe"
    }
  );
}