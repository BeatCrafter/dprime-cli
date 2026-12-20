import { Command } from "commander";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { reset } from "../Features/cli-dev/reset.js";
import { testCreate } from "../Features/cli-dev/testCreate.js";

type CliDevOptions = {
  reset?: boolean;
  create?: boolean;
  all?: boolean;
};

export const cliDevCommand = new Command("cli-dev")
    .description("Dev command to test all dprime features at once")
    .option("-r, --reset", "Resets the tests")
    .option("-c, --create", "Test all create features")
    .option("-a, --all", "Test all features")
    .action(async (options: CliDevOptions) => {
        const targetDir = resolve(process.cwd(), "CliTest")
        await mkdir(targetDir, { recursive: true });
        
        if (options.reset) {
            await reset(targetDir);
        }

        if (options.create) {
            await testCreate(targetDir);
        }

        if (options.all) {
            await testCreate(targetDir);
        }
    })