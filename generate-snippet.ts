import { input, search } from "@inquirer/prompts";
import chalk from "chalk";
import clipboard from "clipboardy";
import fs from "node:fs";
import ora from "ora";

export async function generateSnippet(allFiles: string[]) {
  const spinner = ora("Generating...");

  try {
    const answer = await search<string>({
      message: "파일을 선택하세요:",
      source: async (input) => {
        if (!input) return [];

        const matchedFiles = allFiles.filter((file) =>
          file.toLowerCase().includes(input.toLowerCase())
        );

        return matchedFiles;
      },
    });

    const buffer = fs.readFileSync(answer);
    let texts = buffer.toString();

    const name = await input({
      message: "Snippet name:",
      required: true,
    });

    const prefix = await input({
      message: "prefix:",
      required: true,
    });

    const description = await input({
      message: "description:",
      default: "",
    });

    for (let i = 1; ; i++) {
      const target = await input({
        message: `\$${i}로 수정할 단어:`,
        default: "",
      });

      if (target === "") {
        break;
      }

      const regExp = new RegExp(target, "g");
      texts = texts.replace(regExp, `\$${i}`);
    }

    spinner.start();
    const body = texts.split("\n");

    const snippet = JSON.stringify(
      { [name]: { prefix, description, body } },
      null,
      2
    ).slice(1, -1);
    await clipboard.write(snippet);

    spinner.stop();
    console.log("\nSnippet이 성공적으로 생성되었습니다!");
    console.log("-------\n");
    console.log(snippet);
    console.log(chalk.blue.bold("\nClipboard에 텍스트가 복사되었습니다!"));
  } catch (error) {
    spinner.stop();
    throw error;
  }
}
