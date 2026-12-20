import { rm } from "node:fs/promises";

export async function reset(targetDir: string) {
    await rm(targetDir, { recursive: true, force: true })
}