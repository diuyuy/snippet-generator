#!/usr/bin/env node

import { confirm } from "@inquirer/prompts";
import * as fg from "fast-glob";
import { generateSnippet } from "./generate-snippet";

async function run() {
  try {
    const allFiles = await fg.async(["**/*"], {
      ignore: ["node_modules/**", ".git/**", "dist/**"],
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
