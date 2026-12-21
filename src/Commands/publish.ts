import { Command } from "commander";
import { runPublish, type PublishOptions } from "../Features/publish/publish.js";


export const publish = new Command("publish")
  .description("Build, update version and publish project")
  .option("-M, --major", "Major version update - v1.0.0")
  .option("-m, --minor", "Minor version update - v0.1.0")
  .option("-p, --patch", "Patch version update - v0.0.1")
  .option("-n, --none", "Keep current version")
  .option("-l, --login", "Log into npm before publish")
  .action((options: PublishOptions) => runPublish(process.cwd(), options));