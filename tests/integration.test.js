
import test from 'node:test';
import assert from 'node:assert/strict';

const API_URL = 'http://localhost:3000/api/reports';

test('Frontend API should create, read, update and delete a report', async () => {
    const reportData = {
        riderName: 'Integration Test Rider',
        incidentType: 'Accident',
        location: 'Dublin',
        description: 'Testing frontend and backend connection',
        incidentDate: '2026-12-13'
    };

    // CREATE
    const createResponse = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
    });

    assert.equal(createResponse.status, 201);

    const created = await createResponse.json();
    const reportId = created.report.id;

    try {
        // READ
        const readResponse = await fetch(`${API_URL}/${reportId}`);
        assert.equal(readResponse.status, 200);

        const report = await readResponse.json();
        assert.equal(report.riderName, 'Integration Test Rider');

        // UPDATE
        const updateResponse = await fetch(`${API_URL}/${reportId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'Investigating' })
        });

        assert.equal(updateResponse.status, 200);

        const updated = await updateResponse.json();
        assert.equal(updated.report.status, 'Investigating');

    } finally {
        // DELETE
        const deleteResponse = await fetch(`${API_URL}/${reportId}`, {
            method: 'DELETE'
        });

        assert.equal(deleteResponse.status, 200);
    }
});
