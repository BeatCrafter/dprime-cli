import { Command } from "commander";
import * as p from "@clack/prompts";
import { runBuild } from "../Features/dev/build.js";
import { runDev } from "../Features/dev/runDev.js";
import { runPublish } from "../Features/dev/publish.js";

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

    if (selected === "run") {
      await runDev(targetDir);
    } else if (selected === "build") {
      await runBuild(targetDir);
    } else if (selected === "publish") {
      await runPublish(targetDir, {});
    }
  });

import "../Features/dev/publish.js";
import "../Features/dev/runDev.js";
import "../Features/dev/build.js";