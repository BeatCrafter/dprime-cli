import { execa } from "execa";

export async function setupdb() {
    await execa(
        "npm",
        [
            "i",
        ]
    )
};