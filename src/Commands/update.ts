import { Command } from "commander";
import { execa } from "execa";
import * as p from "@clack/prompts"

interface UpdateOptions {
    majorInclude?: boolean;
}

async function versionCheck() {
    const s = p.spinner()

    s.start("Checking latest version");

    const { stdout: currentRaw} = await execa(
            "dprime",
            [
                "--version"
            ],
            {
                cwd: process.cwd(),
                stdout: "pipe"
            }
        )

        const { stdout: latestRaw } = await execa(
            "npm",
            [
                "view",
                "dprime-cli",
                "version"
            ],
            {
                cwd: process.cwd(),
                stdout: "pipe"
            }
        )

        const currentVersion = currentRaw.trim();
        const latestVersion = latestRaw.trim();

        s.stop("Finished version check");

        return(currentVersion !== latestVersion);
};

async function majorDownload() {
    p.log.message("New version available");

    const s = p.spinner();
        
    s.start(`Downloading latest version`);
    
    await execa(
        "npm",
        [
            "i",
            "-g",
            "dprime-cli@latest"
        ],
        {
            cwd: process.cwd(),
            stdio: "pipe"
        }
    );

    s.stop("Finished download!")
};

async function Download() {
    p.log.message("New version available");

    const s = p.spinner();
        
    s.start(`Downloading latest version`);

    await execa(
        "npm",
        [
            "update",
            "-g",
            "dprime-cli"
        ],
        {
            cwd: process.cwd(),
            stdio: "pipe"
        }
    );

    
    const { stdout } = await execa(
        "dprime",
        [
            "-V"
        ],
        {
            cwd: process.cwd(),
            stdio: "pipe"
        }
    )
    
    s.stop("Finished download!")
    
    const newVersion = stdout.trim();

    p.outro(`New Version: ${newVersion}`)
};

export const update = new Command("update")
    .description("updates package")
    .option("-m, --major-include", "Includes major version updates")
    .action(async (options: UpdateOptions) => {
        
        const newVersionAvailable = await versionCheck();

        if (options.majorInclude && newVersionAvailable) {
            await majorDownload();
        } else if (!options.majorInclude && newVersionAvailable){
            await Download();
        } else {
            p.log.message("No new version for the dprime-cli available.")

            const { stdout } = await execa(
                "dprime",
                [
                    "-V"
                ],
                {
                    cwd: process.cwd(),
                    stdio: "pipe"
                }
            )    
            
            const currentVersion = stdout.trim();

            p.outro(`Current Version: ${currentVersion}`)
        }
    });