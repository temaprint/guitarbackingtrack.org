import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dir = "/Users/artem/WebstormProjects/guitarbackingtrack.org/src/content/chords";

function processFile(filePath) {
    let content = fs.readFileSync(filePath, "utf8");

    // Ищем блок фронтматтера
    const updated = content.replace(
        /^(---\s*\n[\s\S]*?\n---)/m,
        (frontmatter) => frontmatter.replace(/""(.*?)""/g, '"$1"')
    );

    if (content !== updated) {
        // Создаём бэкап
        fs.copyFileSync(filePath, `${filePath}.bak`);
        fs.writeFileSync(filePath, updated, "utf8");
        console.log(`✅ Updated: ${filePath}`);
    } else {
        console.log(`⏩ No changes: ${filePath}`);
    }
}

function walkDirectory(directory) {
    fs.readdirSync(directory).forEach((file) => {
        const fullPath = path.join(directory, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            walkDirectory(fullPath);
        } else if (file.toLowerCase().endsWith(".md")) {
            processFile(fullPath);
        }
    });
}

walkDirectory(dir);
console.log("🎯 Done!");
