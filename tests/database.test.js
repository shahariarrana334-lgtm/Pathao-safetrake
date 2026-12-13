
import test from 'node:test';
import assert from 'node:assert';
import { readReports, saveReports } from '../backend/database.js';

test('Database should return an array of reports', async () => {
    const reports = await readReports();

    assert.ok(Array.isArray(reports));
});

test('Database should save and read reports', async () => {
    const sampleReport = {
        id: 'test-001',
        riderName: 'Test Rider',
        incidentType: 'Accident',
        location: 'Dublin',
        description: 'Testing database',
        incidentDate: '2026-12-13',
        status: 'Pending',
        adminRemarks: ''
    };

    await saveReports([sampleReport]);

    const reports = await readReports();

    assert.deepStrictEqual(reports, [sampleReport]);
});
