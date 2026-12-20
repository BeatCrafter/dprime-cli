import { Command } from "commander";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import * as p from "@clack/prompts"
import { reset } from "../Features/cli-dev/reset.js";
import { testCreate } from "../Features/cli-dev/testCreate.js";
import { testDev } from "../Features/cli-dev/testDev.js";

type CliDevOptions = {
  reset?: boolean;
  create?: boolean;
  dev?: boolean;
  all?: boolean;
};

async function intro(targetDir: string) {
    const s = p.spinner()
    p.intro("Start CLI tests")
    s.start("Create CliTest directory");
    await mkdir(targetDir, { recursive: true });
    s.stop("CliTest directory created");
}

async function testCreateFn(targetDir: string) {
    const s = p.spinner();
    s.start("Testing all create commands");
    await testCreate(targetDir);
    s.stop("Successfully tested all create commands");
}

async function testDevFn(targetDir: string) {
    const s = p.spinner();
    s.start("Testing all dev commands");
    await testDev(targetDir);
    s.stop("Successfully tested all dev commands");
}

async function testAll(targetDir: string) {
    p.log.step("Testing all commands");
    await testCreateFn(targetDir);
    await testDevFn(resolve(targetDir, "dev-tests"));
    //more Commands
    p.outro("Successfully tested all commands");
}

export const cliDevCommand = new Command("cli-dev")
    .description("Dev command to test all dprime features at once")
    .option("-r, --reset", "Resets the tests")
    .option("-c, --create", "Test all create features")
    .option("-d, --dev", "Test all dev features")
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
            await intro(targetDir);
            await testCreateFn(targetDir);
        }

        if (options.dev) {
            await intro(targetDir);
            await testDevFn(resolve(targetDir, "dev-tests"));
        }

        if (options.all) {
            await intro(targetDir);
            await testAll(targetDir);
        }
    })