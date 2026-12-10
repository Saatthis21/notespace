import { readFile } from 'node:fs/promises';
import pool from '../config/database.js';

try {
    const schema = await readFile(
        new URL('../../database/schema.sql', import.meta.url),
        'utf8'
    );

    await pool.query(schema);

    console.log('Notes table initialised successfully.');
} catch (error) {
    console.error('Database initialisation failed:', error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}