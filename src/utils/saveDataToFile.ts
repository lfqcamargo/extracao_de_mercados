import * as fs from "fs";
import * as path from "path";

export function saveDataToFile(data: any[], filename: string): void {
  try {
    const folderPath = path.join(__dirname, "..", "logs");

    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}_${String(
      now.getHours()
    ).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}-${String(
      now.getSeconds()
    ).padStart(2, "0")}`;

    const logPath = path.join(folderPath, `${timestamp}_${filename}.log`);

    const logContent = data
      .map((p) => `Produto: ${p.name}, Preço: ${p.price}, Unidade: ${p.unit}`)
      .join("\n");

    fs.writeFileSync(logPath, logContent, { encoding: "utf-8" });

    console.log(`Produtos salvos em: ${logPath}`);
  } catch (error) {
    console.error("Erro ao salvar os dados no arquivo:", error);
  }
}
