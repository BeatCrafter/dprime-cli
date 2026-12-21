import { Command } from "commander";
import { resolve } from "node:path";
import * as p from "@clack/prompts"
import { reset } from "../Features/cli-dev/reset.js";
import * as cliDevModule from "../Modules/cli-dev-module.js"

type CliDevOptions = {
  reset?: boolean;
  create?: boolean;
  dev?: boolean;
  existence?: boolean;
  all?: boolean;
};

export const cliDevCommand = new Command("cli-dev")
    .description("Dev command to test all dprime features at once")
    .option("-r, --reset", "Resets the tests")
    .option("-c, --create", "Test all create features")
    .option("-d, --dev", "Test all dev features")
    .option("-e, --existence", "Test if CLI detects projects")
    .option("-a, --all", "Test all features")
    .action(async (options: CliDevOptions) => {
        const s = p.spinner();
        const targetDir = resolve(process.cwd(), "CliTest")
        
        if (options.reset) {
            s.start("Delete CliTest directory")
            await reset(targetDir);
            s.stop("Successfully deleted CliTest directory")
        }

        if (options.create) {
            await cliDevModule.intro(targetDir);
            await cliDevModule.testCreateFn(targetDir);
        }

        if (options.dev) {
            await cliDevModule.intro(targetDir);
            await cliDevModule.testDevFn(resolve(targetDir, "dev-tests"));
        }

        if (options.existence){
            await cliDevModule.intro(targetDir);
            await cliDevModule.testDevFn(resolve(targetDir, "dev-tests"));
            cliDevModule.checkExistingProject(resolve(targetDir, "dev-tests"));
        }

        if (options.all) {
            await cliDevModule.intro(targetDir);
            await cliDevModule.testAll(targetDir);
        }
    })