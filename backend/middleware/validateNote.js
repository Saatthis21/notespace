export function validateNote(req, res, next) {
    const { title, content } = req.body ?? {};
    const errors = {};

    // Validate title
    if (typeof title !== 'string' || !title.trim()) {
        errors.title = 'Title is required.';
    } else if (title.trim().length > 100) {
        errors.title = 'Title must not exceed 100 characters.';
    }

    // Validate content
    if (typeof content !== 'string' || !content.trim()) {
        errors.content = 'Content is required.';
    } else if (content.trim().length > 5000) {
        errors.content = 'Content must not exceed 5000 characters.';
    }

    // Return validation errors
    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors
        });
    }

    // Normalise valid input
    req.body = {
        title: title.trim(),
        content: content.trim()
    };

    next();
}

export function validateNoteId(req, res, next) {
    const id = Number(req.params.id);

    if (!/^[1-9]\d*$/.test(req.params.id) ||
        !Number.isInteger(id) ||
        id > 2147483647) {
        return res.status(400).json({
            success: false,
            message: 'Invalid note ID'
        });
    }

    next();
}