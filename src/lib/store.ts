import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Stockage simple en fichiers JSON (dossier /data).
 * Convient à un serveur Node classique (VPS, `next start`).
 * Sur un hébergement serverless (Vercel, Netlify), branchez plutôt une base de données
 * ou un service (Supabase, Google Sheets, e‑mail…) en remplaçant ces deux fonctions.
 */
const dir = path.join(process.cwd(), "data");

export async function readCollection<T>(name: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(dir, `${name}.json`), "utf8");
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

let queue: Promise<unknown> = Promise.resolve();

export function appendToCollection<T>(name: string, entry: T): Promise<void> {
  const run = queue.then(async () => {
    await fs.mkdir(dir, { recursive: true });
    const list = await readCollection<T>(name);
    list.push(entry);
    await fs.writeFile(path.join(dir, `${name}.json`), JSON.stringify(list, null, 2), "utf8");
  });
  queue = run.catch(() => undefined);
  return run;
}

export const makeRef = (prefix: string) =>
  `${prefix}-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
