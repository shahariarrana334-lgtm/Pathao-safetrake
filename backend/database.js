
import fs from 'fs/promises';
import path from 'path';

const filePath = path.join(
  process.cwd(),
  'data',
  'reports.json'
);

export async function readReports() {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await saveReports([]);
      return [];
    }
    throw error;
  }
}

export async function saveReports(reports) {
  await fs.writeFile(
    filePath,
    JSON.stringify(reports, null, 2),
    'utf8'
  );
}
