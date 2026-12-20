import { execa } from "execa";
import { writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

export async function setupCLI(targetDir: string) {
  await execa(
    "npm",
    [
        "pkg", 
        "set", 
        "type=module", 
        "scripts.dev=tsup src/index.ts --format esm --watch", 
        "scripts.build=tsup src/index.ts --format esm --clean"
    ],
    {
      cwd: targetDir,
      stdio: "pipe",
    }
  );

  await execa(
    "npm",
    ["version", "0.1.0"],
    {
      cwd: targetDir,
      stdio: "pipe",
    }
  );

  await execa(
    "npx",
    [
        "tsc", 
        "--init", 
        "--types", 
        "node"
    ],
    {
        cwd: targetDir,
        stdio: "pipe"
    }
  );

  await mkdir(resolve(targetDir, "src/Commands"), { recursive: true });
  await mkdir(resolve(targetDir, "src/Features"), { recursive: true });
  await writeFile(resolve(targetDir, "src/index.ts"), `#!/usr/bin/env node
  
import { Command } from 'commander';
import { <YourCommand> } from './Commands/<Command>.js';
  
const program = new Command();
  
program
    .name('<name>')
    .description('<description>')
    .version('<version>');
  
program.addCommand(<yourCommand>);
//program.addCommand(<more commands>)
  
program.parse();`);

  await writeFile(resolve(targetDir, ".gitignore"), `node_modules\ndist`);
}