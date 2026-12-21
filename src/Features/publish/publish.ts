import * as p from "@clack/prompts"
import * as publisher from "../../Modules/publisher.js"

export async function runPublish(targetDir: string, options: publisher.PublishOptions) {
    p.intro("Start publishing process");

    await publisher.buildProject(targetDir);
    await publisher.versionUpdate(targetDir, options);
    await publisher.Login(targetDir, publisher.isLoggedIn(targetDir));
    await publisher.publish(targetDir);

     p.outro("Successfully published your project to npm!");
}