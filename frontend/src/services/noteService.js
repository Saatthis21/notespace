const API_URL = '/api/notes';

async function request(path = '', options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    // DELETE returns no response body
    if (response.status === 204) {
        return null;
    }

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || 'Something went wrong'
        );

        error.errors = result.errors;

        throw error;
    }

    return result.data;
}

// Retrieve all notes
export function getNotes() {
    return request();
}

// Retrieve a specific note
export function getNote(id) {
    return request(`/${id}`);
}

// Create a note
export function createNote(note) {
    return request('', {
        method: 'POST',
        body: JSON.stringify(note)
    });
}

// Update a note
export function updateNote(id, note) {
    return request(`/${id}`, {
        method: 'PUT',
        body: JSON.stringify(note)
    });
}

// Delete a note
export function deleteNote(id) {
    return request(`/${id}`, {
        method: 'DELETE'
    });
}