import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { getStore, type Store } from "@netlify/blobs";

/**
 * Stockage des commandes et réservations : une entrée par clé.
 * - Sur Netlify : Netlify Blobs (tableau de bord du site → Blobs).
 * - Ailleurs (développement, VPS) : un fichier par entrée dans /data.
 */
type Collection = "commandes" | "reservations";

const dir = path.join(process.cwd(), "data");

function blobs(name: Collection): Store | null {
  try {
    return getStore(name);
  } catch (e) {
    // Hors de Netlify, le contexte Blobs n'existe pas : on utilise les fichiers.
    if (e instanceof Error && e.name === "MissingBlobsEnvironmentError") return null;
    throw e;
  }
}

/** En cas de panne, Blobs réessaie longtemps : on répond au client au bout de 8 s. */
function withTimeout<T>(work: Promise<T>, ms = 8000): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Stockage trop lent à répondre")), ms);
  });
  return Promise.race([work, limit]).finally(() => clearTimeout(timer));
}

/** Crée une entrée. Renvoie `false` si la clé existe déjà ; lève une erreur si l'enregistrement échoue. */
export async function createEntry(name: Collection, key: string, entry: unknown): Promise<boolean> {
  const store = blobs(name);
  if (store) return (await withTimeout(store.setJSON(key, entry, { onlyIfNew: true }))).modified;

  await fs.mkdir(path.join(dir, name), { recursive: true });
  try {
    await fs.writeFile(path.join(dir, name, `${key}.json`), JSON.stringify(entry, null, 2), { encoding: "utf8", flag: "wx" });
    return true;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw e;
  }
}

export async function listKeys(name: Collection): Promise<string[]> {
  const store = blobs(name);
  if (store) return (await store.list()).blobs.map((b) => b.key);
  try {
    const files = await fs.readdir(path.join(dir, name));
    return files.filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

/** Un créneau = une clé : deux clients ne peuvent pas réserver le même. */
export const slotKey = (date: string, time: string) => `${date}_${time.replace(":", "h")}`;
export const parseSlotKey = (key: string) => {
  const [date, time = ""] = key.split("_");
  return { date, time: time.replace("h", ":") };
};

export const makeRef = (prefix: string) =>
  `${prefix}-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
