import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const filePath = path.join(dataDir, 'calendly_submissions.jsonl');

async function ensureDir() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (e) {
    // ignore
  }
}

export async function appendSubmissionLine(obj: any) {
  await ensureDir();
  const line = JSON.stringify({ ts: new Date().toISOString(), data: obj });
  await fs.appendFile(filePath, line + '\n', 'utf8');
  return { path: filePath };
}

export async function readAllSubmissions(): Promise<any[]> {
  try {
    const txt = await fs.readFile(filePath, 'utf8');
    return txt.split(/\r?\n/).filter(Boolean).map(l => JSON.parse(l));
  } catch (e) {
    return [];
  }
}

export default {
  appendSubmissionLine,
  readAllSubmissions,
};
