import { get as idbGet, set as idbSet, keys as idbKeys, clear as idbClear, del as idbDel } from 'idb-keyval';

const STORE_PREFIX = 'fhub:';
const PARENT_PIN_KEY = `${STORE_PREFIX}parent_pin`;
const DEFAULT_PARENT_PIN = import.meta.env.VITE_PARENT_PIN || '1234';

const isCloud = () =>
  Boolean(import.meta.env.VITE_POSTGRES_API_URL && import.meta.env.VITE_S3_BUCKET_URL);

const apiBase = import.meta.env.VITE_POSTGRES_API_URL || '';

async function idbAll() {
  const ks = await idbKeys();
  const out = {};
  for (const k of ks) {
    const clean = k.startsWith(STORE_PREFIX) ? k.slice(STORE_PREFIX.length) : k;
    out[clean] = await idbGet(k);
  }
  return out;
}

export const storageEngine = {
  async init() {
    const existing = await this.get(PARENT_PIN_KEY);
    if (existing === null) {
      await this.set(PARENT_PIN_KEY, DEFAULT_PARENT_PIN);
    }
    return true;
  },
  async get(key) {
    if (isCloud()) {
      try {
        const res = await fetch(`${apiBase}/state/${encodeURIComponent(key)}`, {
          credentials: 'include',
        });
        if (res.status === 404) return null;
        if (!res.ok) throw new Error(`GET ${key} failed: ${res.status}`);
        return res.json();
      } catch (err) {
        console.warn(`storageEngine.get(${key}) cloud failed, falling back to IndexedDB`, err);
        return idbGet(idbKey(key)) || null;
      }
    }
    return idbGet(idbKey(key)) || null;
  },
  async set(key, value) {
    if (isCloud()) {
      try {
        await fetch(`${apiBase}/state/${encodeURIComponent(key)}`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(value),
        });
        return value;
      } catch (err) {
        console.warn(`storageEngine.set(${key}) cloud failed, falling back to IndexedDB`, err);
        await idbSet(idbKey(key), value);
        return value;
      }
    }
    await idbSet(idbKey(key), value);
    return value;
  },
  async remove(key) {
    if (isCloud()) {
      try {
        await fetch(`${apiBase}/state/${encodeURIComponent(key)}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        return;
      } catch (err) {
        console.warn(`storageEngine.remove(${key}) cloud failed, falling back`, err);
        await idbDel(idbKey(key));
        return;
      }
    }
    await idbDel(idbKey(key));
  },
  async all() {
    if (isCloud()) {
      try {
        const res = await fetch(`${apiBase}/state`, { credentials: 'include' });
        if (!res.ok) throw new Error(`all() failed: ${res.status}`);
        return res.json();
      } catch (err) {
        console.warn('storageEngine.all() cloud failed, falling back to IndexedDB', err);
        return idbAll();
      }
    }
    return idbAll();
  },
  async exportJSON() {
    return await this.all();
  },
  async importJSON(data) {
    if (!data || typeof data !== 'object') throw new Error('importJSON expects an object');
    if (isCloud()) {
      for (const [k, v] of Object.entries(data)) await this.set(k, v);
    } else {
      for (const [k, v] of Object.entries(data)) await idbSet(idbKey(k), v);
    }
    return true;
  },
  async clearAll() {
    if (isCloud()) {
      try {
        await fetch(`${apiBase}/state`, { method: 'DELETE', credentials: 'include' });
      } catch (err) {
        console.warn('clearAll cloud failed, falling back', err);
        await idbClear();
      }
      return;
    }
    await idbClear();
  },
  async getParentPin() {
    const pin = await this.get(PARENT_PIN_KEY);
    return pin || DEFAULT_PARENT_PIN;
  },
  async setParentPin(pin) {
    return this.set(PARENT_PIN_KEY, pin);
  },
};

export default storageEngine;

function idbKey(key) {
  return `${STORE_PREFIX}${key}`;
}
