import express from 'express';

import {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
} from '../controllers/noteController.js';

import {
    validateNote,
    validateNoteId
} from '../middleware/validateNote.js';

const router = express.Router();

// Retrieve all notes
router.get('/', getAllNotes);

// Retrieve a specific note
router.get('/:id', validateNoteId, getNoteById);

// Create a note
router.post('/', validateNote, createNote);

// Update a note
router.put('/:id', validateNoteId, validateNote, updateNote);

// Delete a note
router.delete('/:id', validateNoteId, deleteNote);

export default router;