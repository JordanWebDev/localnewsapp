import Database from 'better-sqlite3';
import path from 'path';

// The DB is located one level up from the Next.js app root
// c:/Users/bigon/Desktop/LocalProjects/Localnews/news.db
const dbPath = path.resolve(process.cwd(), '../news_v3.db');
const dbPathDev = path.join('c:', 'Users', 'bigon', 'Desktop', 'LocalProjects', 'Localnews', 'news_v3.db');

let db: Database.Database;

try {
    // Try absolute path first to be sure
    db = new Database(dbPathDev, { verbose: console.log, fileMustExist: true });
} catch (error) {
    console.warn(`Failed to open database at ${dbPathDev}, trying relative...`, error);
    try {
        db = new Database(dbPath, { verbose: console.log, fileMustExist: true });
    } catch (e2) {
        console.error(`Failed to open database at ${dbPath} `, e2);
        db = new Database(':memory:');
    }
}

import { Article } from '../types';

const AB_CITIES = [
    'Calgary', 'Edmonton', 'Red Deer', 'Lethbridge', 'St. Albert',
    'Medicine Hat', 'Grande Prairie', 'Airdrie', 'Spruce Grove',
    'Leduc', 'Fort McMurray', 'Banff', 'Jasper', 'Canmore'
];

export function getFeed(limit = 50, offset = 0, locations: string[] = []): Article[] {
    let query = `
SELECT
articles.id,
    articles.title,
    articles.url,
    articles.summary,
    articles.content,
    articles.image_url,
    articles.published_at,
    sources.name as source_name,
    sources.type as source_type,
    sources.location
        FROM articles 
        JOIN sources ON articles.source_id = sources.id
    `;

    const params: any[] = [];
    const whereClauses: string[] = [];

    // 1. Base Location Filter (strict match on source.location)
    if (locations.length > 0) {
        whereClauses.push(`sources.location IN(${locations.map(() => '?').join(',')})`);
        params.push(...locations);
    }

    // 2. keyword Smart Expansion for Alberta
    // "search for news headers ... for cities and towns inside the province of Alberta"
    if (locations.includes('Alberta')) {
        const cityOrs = AB_CITIES.map(() => `articles.title LIKE ? `).join(' OR ');
        whereClauses.push(`(${cityOrs})`);
        AB_CITIES.forEach(city => params.push(`% ${city}% `));
    }

    if (whereClauses.length > 0) {
        // Combine with OR to be additive (Source matches specific location OR Title matches keyword)
        query += ` WHERE ${whereClauses.join(' OR ')} `;
    }

    query += ` ORDER BY articles.published_at DESC LIMIT ? OFFSET ? `;
    params.push(limit, offset);

    const stmt = db.prepare(query);
    return stmt.all(...params) as Article[];
}

export function getSources() {
    return db.prepare('SELECT * FROM sources').all();
}
