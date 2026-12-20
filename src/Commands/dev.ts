import { Command } from "commander";
import * as p from "@clack/prompts";
import { runBuild } from "../Features/dev/build.js";
import { runDev } from "../Features/dev/runDev.js";
import { runPublish, type DevOptions } from "../Features/dev/publish.js";

export const devCommand = new Command("dev")
  .description("Runs different dev commands")
  .action(async () => {
    const selected = await p.select({
      message: "You didn't choose a command. What do you want to do?",
      options: [
        { value: "run", label: "dev", hint: "Run dev-mode" },
        { value: "build", label: "build", hint: "Build project" },
        { value: "publish", label: "publish", hint: "Publish project to npm" },
      ],
    });

    if (p.isCancel(selected)) {
      p.cancel("Cancelled.");
      return;
    }

    const targetDir = process.cwd();
    if (selected === "run") await runDev(targetDir);
    if (selected === "build") await runBuild(targetDir);
    if (selected === "publish") await runPublish(targetDir, {});
  });

devCommand
  .command("run")
  .description("Run dev-mode")
  .action(() => runDev(process.cwd()));

devCommand
  .command("build")
  .description("Build project")
  .action(() => runBuild(process.cwd()));

devCommand
  .command("publish")
  .description("Build, update version and publish project")
  .option("-b, --major", "Major version update - v1.0.0")
  .option("-m, --minor", "Minor version update - v0.1.0")
  .option("-s, --patch", "Patch version update - v0.0.1")
  .action((options: DevOptions) => runPublish(process.cwd(), options));