import fs from "fs/promises";
async function readFileSafe() {
  try {
    const data = await fs.readFile("missing.txt", "utf-8");
    console.log(data);
  } catch (error) {
    console.log("File not found. Please check the file name.");
  }
}

readFileSafe();
