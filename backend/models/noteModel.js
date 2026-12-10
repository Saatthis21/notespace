import pool from '../config/database.js';

// Retrieve all notes
export async function findAll() {
    const result = await pool.query(
        'SELECT * FROM notes ORDER BY updated_at DESC, id DESC'
    );

    return result.rows;
}

// Retrieve a specific note
export async function findById(id) {
    const result = await pool.query(
        'SELECT * FROM notes WHERE id = $1',
        [id]
    );

    return result.rows[0];
}

// Create a new note
export async function create(title, content) {
    const result = await pool.query(
        `INSERT INTO notes (title, content)
         VALUES ($1, $2)
         RETURNING *`,
        [title, content]
    );

    return result.rows[0];
}

// Update an existing note
export async function update(id, title, content) {
    const result = await pool.query(
        `UPDATE notes
         SET title = $1,
             content = $2,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $3
         RETURNING *`,
        [title, content, id]
    );

    return result.rows[0];
}

// Delete a note
export async function remove(id) {
    const result = await pool.query(
        'DELETE FROM notes WHERE id = $1 RETURNING id',
        [id]
    );

    return result.rows[0];
}