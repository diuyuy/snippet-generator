#!/usr/bin/env node

import { confirm } from "@inquirer/prompts";
import fg from "fast-glob";
import fs from "node:fs";
import { generateSnippet } from "./generate-snippet";

async function run() {
  try {
    const gitignoreBuffer = fs.readFileSync(".gitignore");
    const gitignore = Buffer.from(gitignoreBuffer).toString();
    const ignoreList = gitignore
      .split("\n")
      .map((str) => str.trim())
      .filter((str) => str !== "" && !str.startsWith("#"));

    const allFiles = await fg(["**/*"], {
      ignore: [".git/**", ...ignoreList],
      dot: true,
    });

    while (true) {
      await generateSnippet(allFiles);
      console.log("\n------------\n");
      const answer = await confirm({
        message: "새로운 스니펫을 생성하시겠습니까?",
        default: false,
      });

      if (!answer) break;
    }
  } catch (error) {
    if (error instanceof Error && error.name === "ExitPromptError") {
    } else {
      throw error;
    }
  }
}

run();
