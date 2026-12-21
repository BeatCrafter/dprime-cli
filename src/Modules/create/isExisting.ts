import * as p from "@clack/prompts"
import { findProjectRoot } from "../detection/DirDetector.js";

export async function IsExistingRoot(targetDir: string){    
    const existingRoot = findProjectRoot(targetDir);

    if (existingRoot) {
        p.log.warn("A project already exists");
        p.outro("Setup canceled");
        process.exit(1);
    } else {
        p.log.message("No other project found");
    }
}