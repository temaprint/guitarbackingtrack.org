// fix_name.cjs
const fs = require('fs');

const filePath = '/Users/artem/WebstormProjects/guitarbackingtrack.org/src/data/tracks.json';
const backupPath = filePath + '.bak';

try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);

    if (!Array.isArray(data)) {
        throw new Error('JSON не является массивом треков');
    }

    let changes = 0;

    data.forEach(track => {
        if (typeof track.title === 'string' && track.title.includes('-')) {
            track.title = track.title.replace(/-/g, ' ').trim();
            changes++;
        }
    });

    if (changes > 0) {
        fs.copyFileSync(filePath, backupPath);
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
        console.log(`✅ Исправлено ${changes} title(ов). Бэкап: ${backupPath}`);
    } else {
        console.log('⚠️ Не найдено title с дефисами.');
    }
} catch (e) {
    console.error('Ошибка:', e.message);
}
