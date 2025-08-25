import 'dotenv/config';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
    console.error('Please set OPENAI_API_KEY in your .env file');
    process.exit(1);
}

const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

// Пути к файлам
const allPath = path.resolve('/Users/artem/WebstormProjects/guitarbackingtrack.org/all.txt');
const songPath = path.resolve('/Users/artem/WebstormProjects/guitarbackingtrack.org/song.txt');
const checkedPath = path.resolve('/Users/artem/WebstormProjects/guitarbackingtrack.org/checked.txt');

async function main() {
    // Читаем все строки
    const allContent = await fs.readFile(allPath, 'utf-8');
    const allLines = allContent.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    // Загружаем уже проверенные строки
    let checked = [];
    try {
        const checkedContent = await fs.readFile(checkedPath, 'utf-8');
        checked = checkedContent.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    } catch {}

    // Загружаем уже найденные песни
    let foundSongs = [];
    try {
        const songContent = await fs.readFile(songPath, 'utf-8');
        foundSongs = songContent.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    } catch {}

    // Отфильтруем только непроверенные
    const toCheck = allLines.filter(line => !checked.includes(line));

    console.log(`Всего строк: ${allLines.length}`);
    console.log(`Уже проверено: ${checked.length}`);
    console.log(`Осталось проверить: ${toCheck.length}\n`);

    for (const line of toCheck) {
        console.log(`🔍 Checking: "${line}"`);

        const prompt = `
Answer only with "true" or "false".
The user will give you a string that may be a song title with the word "chords".
Return "true" if it refers to an actual known song title (with or without the word "chords"), otherwise return "false".

String: "${line}"
    `.trim();

        let answer;
        try {
            const response = await openai.chat.completions.create({
                model: 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: 'You are a music knowledge validator.' },
                    { role: 'user', content: prompt },
                ],
                max_tokens: 5,
                temperature: 0,
            });

            answer = response.choices[0].message.content.trim().toLowerCase();
        } catch (err) {
            console.error(`⚠️ API error for "${line}":`, err.message);
            break; // чтобы можно было перезапустить
        }

        // Запишем в checked.txt
        await fs.appendFile(checkedPath, line + '\n', 'utf-8');

        if (answer === 'true') {
            console.log(`✅ Song detected: "${line}"`);
            await fs.appendFile(songPath, line + '\n', 'utf-8');
        } else {
            console.log(`❌ Not a song: "${line}"`);
        }
    }

    console.log(`\n✅ Done! Progress saved in ${checkedPath}`);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
