import { Command } from "commander";
import { runPublish } from "../Features/publish/publish.js";
import type { PublishOptions } from "../Modules/publisher.js";

export const publish = new Command("publish")
  .description("Build, update version and publish project")
  .option("-M, --major", "Major version update - v1.0.0")
  .option("-m, --minor", "Minor version update - v0.1.0")
  .option("-p, --patch", "Patch version update - v0.0.1")
  .option("-n, --none", "Keep current version")
  .action((options: PublishOptions) => runPublish(process.cwd(), options));