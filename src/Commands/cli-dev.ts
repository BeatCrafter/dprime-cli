import { Command } from "commander";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import * as p from "@clack/prompts"
import { reset } from "../Features/cli-dev/reset.js";
import { testCreate } from "../Features/cli-dev/testCreate.js";

type CliDevOptions = {
  reset?: boolean;
  create?: boolean;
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
    s.stop("Successfully testet all create commands");
}

async function testAll(targetDir: string) {
    const s = p.spinner();
    s.start("Testing all commands");
    await testCreateFn(targetDir);
    //more Commands
    s.stop("Successfully tested all commands");
}

export const cliDevCommand = new Command("cli-dev")
    .description("Dev command to test all dprime features at once")
    .option("-r, --reset", "Resets the tests")
    .option("-c, --create", "Test all create features")
    .option("-a, --all", "Test all features")
    .action(async (options: CliDevOptions) => {
        const s = p.spinner();
        const targetDir = resolve(process.cwd(), "CliTest")
        
        if (options.reset) {
            s.start("Delete CliTest directory")
            await reset(targetDir);
            s.stop("Succsessfully deleted CliTest directory")
        }

        if (options.create) {
            intro(targetDir);
            await testCreateFn(targetDir);
        }

        if (options.all) {
            intro(targetDir);
            await testAll(targetDir);
        }
    })