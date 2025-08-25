import 'dotenv/config';
import fs from 'fs';
import { parseStringPromise } from 'xml2js';
import fetch from 'node-fetch';

const key = process.env.INDEXNOW_KEY;
const host = process.env.INDEXNOW_HOST;
const keyLocation = process.env.INDEXNOW_KEY_LOCATION;

// Здесь задаём путь к sitemap прямо в коде:
const sitemapFile = '/Users/artem/WebstormProjects/guitarbackingtrack.org/dist/sitemap-index.xml';

if (!key || !host || !keyLocation) {
    console.error('❌ Не заданы переменные окружения INDEXNOW_KEY, INDEXNOW_HOST, INDEXNOW_KEY_LOCATION');
    process.exit(1);
}

async function parseSitemap(file) {
    try {
        const xmlData = await fs.promises.readFile(file, 'utf-8');
        const result = await parseStringPromise(xmlData);

        if (result.urlset && result.urlset.url) {
            return result.urlset.url.map(u => u.loc[0]);
        }

        if (result.sitemapindex && result.sitemapindex.sitemap) {
            const sitemapUrls = result.sitemapindex.sitemap.map(s => s.loc[0]);
            let urls = [];

            for (const smUrl of sitemapUrls) {
                console.log(`Читаю вложенный sitemap: ${smUrl}`);

                const resp = await fetch(smUrl);
                if (!resp.ok) throw new Error(`Ошибка при загрузке sitemap ${smUrl}`);

                const xml = await resp.text();
                const parsed = await parseStringPromise(xml);

                if (parsed.urlset && parsed.urlset.url) {
                    const innerUrls = parsed.urlset.url.map(u => u.loc[0]);
                    urls = urls.concat(innerUrls);
                }
            }

            return urls;
        }

        return [];
    } catch (e) {
        console.error('Ошибка при парсинге sitemap:', e.message);
        return [];
    }
}

const payloadTemplate = {
    host,
    key,
    keyLocation,
    urlList: []
};

const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://yandex.com/indexnow'
];

async function sendIndexNow(urlList) {
    if (urlList.length === 0) {
        console.error('Нет URL для отправки.');
        return;
    }

    const batchSize = 400;
    for (let i = 0; i < urlList.length; i += batchSize) {
        const batch = urlList.slice(i, i + batchSize);
        const payload = { ...payloadTemplate, urlList: batch };

        for (const endpoint of endpoints) {
            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json; charset=utf-8' },
                    body: JSON.stringify(payload)
                });

                if (!res.ok) {
                    throw new Error(`HTTP ${res.status} ${res.statusText}`);
                }

                console.log(`✅ Отправлено ${batch.length} URL в ${endpoint}`);
            } catch (err) {
                console.error(`❌ Ошибка при отправке в ${endpoint}:`, err.message);
            }
        }
    }

}

(async () => {
    const urls = await parseSitemap(sitemapFile);
    console.log(`Всего URL для отправки: ${urls.length}`);

    await sendIndexNow(urls);
})();
