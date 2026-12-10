import test from 'node:test';
import assert from 'node:assert/strict';

const API_URL = 'http://localhost:5000/api/notes';

const lengths = {
    title: [0, 1, 2, 99, 100, 101],
    content: [0, 1, 2, 4999, 5000, 5001]
};

for (const [field, values] of Object.entries(lengths)) {
    const maxLength = field === 'title' ? 100 : 5000;

    for (const length of values) {
        test(`${field}: ${length} characters`, async () => {
            const payload = {
                title: 'Boundary Test Note',
                content: 'Testing note validation.'
            };

            payload[field] = 'A'.repeat(length);

            const expectedStatus =
                length >= 1 && length <= maxLength ? 201 : 400;

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            try {
                assert.equal(response.status, expectedStatus);

                if (expectedStatus === 201) {
                    assert.equal(result.success, true);
                    assert.equal(result.data[field], payload[field]);
                } else {
                    assert.equal(result.success, false);
                    assert.ok(result.errors[field]);
                }
            } finally {
                // Clean up any note created by this test
                if (result.data?.id && response.status === 201) {
                    const cleanup = await fetch(
                        `${API_URL}/${result.data.id}`,
                        { method: 'DELETE' }
                    );

                    assert.equal(cleanup.status, 204);
                }
            }
        });
    }
}