import * as Note from '../models/noteModel.js';

// GET /api/notes
export async function getAllNotes(req, res) {
    const notes = await Note.findAll();

    res.status(200).json({
        success: true,
        data: notes
    });
}

// GET /api/notes/:id
export async function getNoteById(req, res) {
    const note = await Note.findById(req.params.id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        });
    }

    res.status(200).json({
        success: true,
        data: note
    });
}

// POST /api/notes
export async function createNote(req, res) {
    const { title, content } = req.body;

    const note = await Note.create(title, content);

    res.status(201).json({
        success: true,
        message: 'Note created successfully',
        data: note
    });
}

// PUT /api/notes/:id
export async function updateNote(req, res) {
    const { title, content } = req.body;

    const note = await Note.update(
        req.params.id,
        title,
        content
    );

    if (!note) {
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Note updated successfully',
        data: note
    });
}

// DELETE /api/notes/:id
export async function deleteNote(req, res) {
    const note = await Note.remove(req.params.id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: 'Note not found'
        });
    }

    res.status(204).send();
}