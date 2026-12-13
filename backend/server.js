
import express from 'express';
import cors from 'cors';
import { randomUUID } from 'crypto';
import { readReports, saveReports } from './database.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Test API
app.get('/', (req, res) => {
  res.json({ message: 'Pathao SafeTrack API is running!' });
});

// READ all reports
app.get('/api/reports', async (req, res) => {
  try {
    let reports = await readReports();
    const { search, status } = req.query;

    if (search) {
      reports = reports.filter(report =>
        report.riderName.toLowerCase().includes(search.toLowerCase()) ||
        report.incidentType.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status) {
      reports = reports.filter(report =>
        report.status.toLowerCase() === status.toLowerCase()
      );
    }

    res.json(reports);
  } catch (error) {
    console.error('READ ERROR:', error);
    res.status(500).json({ message: 'Could not read reports' });
  }
});

// READ one report
app.get('/api/reports/:id', async (req, res) => {
  try {
    const reports = await readReports();
    const report = reports.find(r => r.id === req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// CREATE report
app.post('/api/reports', async (req, res) => {
  try {
    const { riderName, incidentType, location, description, incidentDate } = req.body;

    if (!riderName?.trim() || !incidentType?.trim() ||
        !location?.trim() || !description?.trim() || !incidentDate) {
      return res.status(400).json({
        message: 'Please complete all required fields'
      });
    }

    const reports = await readReports();

    const newReport = {
      id: randomUUID(),
      riderName: riderName.trim(),
      incidentType: incidentType.trim(),
      location: location.trim(),
      description: description.trim(),
      incidentDate,
      status: 'Pending',
      adminRemarks: '',
      createdAt: new Date().toISOString()
    };

    reports.push(newReport);
    await saveReports(reports);

    res.status(201).json({
      message: 'Report created successfully',
      report: newReport
    });
  } catch (error) {
    console.error('CREATE ERROR:', error);
    res.status(500).json({ message: 'Could not create report' });
  }
});

// UPDATE report
app.put('/api/reports/:id', async (req, res) => {
  try {
    const reports = await readReports();
    const index = reports.findIndex(r => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Report not found' });
    }

    const allowedFields = [
      'riderName', 'incidentType', 'location',
      'description', 'incidentDate', 'status', 'adminRemarks'
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowedFields.includes(key))
    );

    const allowedStatuses = ['Pending', 'Investigating', 'Resolved'];

    if (updates.status && !allowedStatuses.includes(updates.status)) {
      return res.status(400).json({ message: 'Invalid report status' });
    }

    reports[index] = {
      ...reports[index],
      ...updates,
      id: reports[index].id
    };

    await saveReports(reports);

    res.json({
      message: 'Report updated successfully',
      report: reports[index]
    });
  } catch (error) {
    console.error('UPDATE ERROR:', error);
    res.status(500).json({ message: 'Could not update report' });
  }
});

// DELETE report
app.delete('/api/reports/:id', async (req, res) => {
  try {
    const reports = await readReports();
    const filteredReports = reports.filter(r => r.id !== req.params.id);

    if (filteredReports.length === reports.length) {
      return res.status(404).json({ message: 'Report not found' });
    }

    await saveReports(filteredReports);
    res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    console.error('DELETE ERROR:', error);
    res.status(500).json({ message: 'Could not delete report' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Pathao SafeTrack API running at http://localhost:${PORT}`);
});
