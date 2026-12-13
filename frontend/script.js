
const API_URL = 'http://localhost:3000/api/reports';

const form = document.getElementById('reportForm');
const table = document.getElementById('reportTable');
const message = document.getElementById('message');

const reportId = document.getElementById('reportId');
const submitButton = document.getElementById('submitButton');
const cancelButton = document.getElementById('cancelButton');

const searchInput = document.getElementById('searchInput');
const filterStatus = document.getElementById('filterStatus');

// Display messages
function showMessage(text) {
    message.textContent = text;
}

// READ: Get reports from backend
async function loadReports() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Failed to load reports');
        }

        const reports = await response.json();

        const search = searchInput.value.toLowerCase();
        const status = filterStatus.value;

        const filteredReports = reports.filter(report => {
            const matchesSearch =
                report.riderName.toLowerCase().includes(search) ||
                report.incidentType.toLowerCase().includes(search);

            const matchesStatus =
                !status || report.status === status;

            return matchesSearch && matchesStatus;
        });

        displayReports(filteredReports);

        document.getElementById('reportCount').textContent =
            `Total Reports: ${filteredReports.length}`;

    } catch (error) {
        showMessage('Error: Could not connect to the API.');
        console.error(error);
    }
}

// Display reports in HTML table
function displayReports(reports) {
    table.replaceChildren();

    if (reports.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 7;
        cell.textContent = 'No reports found.';

        row.appendChild(cell);
        table.appendChild(row);
        return;
    }

    reports.forEach(report => {
        const row = document.createElement('tr');

        const values = [
            report.riderName,
            report.incidentType,
            report.location,
            report.incidentDate,
            report.status,
            report.adminRemarks || 'No remarks'
        ];

        values.forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement('td');

        // UPDATE button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';

        editButton.addEventListener('click', () => {
            editReport(report);
        });

        // DELETE button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';

        deleteButton.addEventListener('click', () => {
            deleteReport(report.id);
        });

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// CREATE and UPDATE
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const id = reportId.value;

    const reportData = {
        riderName: document.getElementById('riderName').value.trim(),
        incidentType: document.getElementById('incidentType').value,
        location: document.getElementById('location').value.trim(),
        incidentDate: document.getElementById('incidentDate').value,
        description: document.getElementById('description').value.trim(),
        status: document.getElementById('status').value,
        adminRemarks: document.getElementById('adminRemarks').value.trim()
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? 'PUT' : 'POST';

    try {
        submitButton.disabled = true;

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(reportData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Operation failed');
        }

        showMessage(result.message);

        resetForm();
        await loadReports();

    } catch (error) {
        showMessage(error.message);
    } finally {
        submitButton.disabled = false;
    }
});

// Load existing report into form for editing
function editReport(report) {
    reportId.value = report.id;

    document.getElementById('riderName').value = report.riderName;
    document.getElementById('incidentType').value = report.incidentType;
    document.getElementById('location').value = report.location;
    document.getElementById('incidentDate').value = report.incidentDate;
    document.getElementById('description').value = report.description;
    document.getElementById('status').value = report.status;
    document.getElementById('adminRemarks').value =
        report.adminRemarks || '';

    submitButton.textContent = 'Update Report';
    cancelButton.hidden = false;

    form.scrollIntoView({ behavior: 'smooth' });
}

// DELETE
async function deleteReport(id) {
    const confirmed = confirm(
        'Are you sure you want to delete this report?'
    );

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage(result.message);
        await loadReports();

    } catch (error) {
        showMessage(error.message);
    }
}

// Reset form
function resetForm() {
    form.reset();
    reportId.value = '';

    submitButton.textContent = 'Submit Report';
    cancelButton.hidden = true;
}

cancelButton.addEventListener('click', resetForm);

// Search and filter
searchInput.addEventListener('input', loadReports);
filterStatus.addEventListener('change', loadReports);

document.getElementById('refreshButton')
    .addEventListener('click', loadReports);

// Initial loading
loadReports();
