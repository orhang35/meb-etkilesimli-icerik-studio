import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const CONTENTS_DIR = path.join(DATA_DIR, 'contents');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

const DEFAULT_SETTINGS = {
  activeProvider: 'gemini',
  providers: {
    gemini: {
      apiKey: '',
      model: 'gemini-2.5-flash'
    },
    openai: {
      apiKey: '',
      model: 'gpt-4o-mini'
    },
    claude: {
      apiKey: '',
      model: 'claude-sonnet-4-20250514'
    },
    custom: {
      apiKey: '',
      baseUrl: 'http://localhost:11434/v1',
      model: 'llama3.2'
    }
  }
};

export function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CONTENTS_DIR)) {
    fs.mkdirSync(CONTENTS_DIR, { recursive: true });
  }
}

export function getSettings() {
  ensureDirectories();
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(DEFAULT_SETTINGS, null, 2), 'utf-8');
    return structuredClone(DEFAULT_SETTINGS);
  }
  try {
    const raw = fs.readFileSync(SETTINGS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      activeProvider: parsed.activeProvider || DEFAULT_SETTINGS.activeProvider,
      providers: {
        gemini: { ...DEFAULT_SETTINGS.providers.gemini, ...(parsed.providers?.gemini || {}) },
        openai: { ...DEFAULT_SETTINGS.providers.openai, ...(parsed.providers?.openai || {}) },
        claude: { ...DEFAULT_SETTINGS.providers.claude, ...(parsed.providers?.claude || {}) },
        custom: { ...DEFAULT_SETTINGS.providers.custom, ...(parsed.providers?.custom || {}) }
      }
    };
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

export function saveSettings(newSettings) {
  ensureDirectories();
  const current = getSettings();
  const merged = {
    activeProvider: newSettings.activeProvider || current.activeProvider,
    providers: {
      gemini: { ...current.providers.gemini, ...(newSettings.providers?.gemini || {}) },
      openai: { ...current.providers.openai, ...(newSettings.providers?.openai || {}) },
      claude: { ...current.providers.claude, ...(newSettings.providers?.claude || {}) },
      custom: { ...current.providers.custom, ...(newSettings.providers?.custom || {}) }
    }
  };
  fs.writeFileSync(SETTINGS_FILE, JSON.stringify(merged, null, 2), 'utf-8');
  return merged;
}

export function generateId() {
  return crypto.randomUUID();
}

export function listContents() {
  ensureDirectories();
  const files = fs.readdirSync(CONTENTS_DIR).filter((f) => f.endsWith('.json'));
  const items = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(CONTENTS_DIR, file), 'utf-8');
      const data = JSON.parse(raw);
      items.push({
        id: data.id,
        title: data.title,
        level: data.level,
        levelLabel: data.levelLabel,
        grade: data.grade,
        subject: data.subject,
        topic: data.topic || '',
        outcome: data.outcome,
        mode: data.mode,
        gameType: data.gameType,
        favorite: Boolean(data.favorite),
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        provider: data.provider || 'sample'
      });
    } catch {
      // Bozuk dosya varsa atla
    }
  }
  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getContent(id) {
  ensureDirectories();
  const safeId = path.basename(id);
  const filePath = path.join(CONTENTS_DIR, `${safeId}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

export function saveContent(content) {
  ensureDirectories();
  const now = new Date().toISOString();
  const item = {
    ...content,
    id: content.id || generateId(),
    createdAt: content.createdAt || now,
    updatedAt: now
  };
  const safeId = path.basename(item.id);
  fs.writeFileSync(path.join(CONTENTS_DIR, `${safeId}.json`), JSON.stringify(item, null, 2), 'utf-8');
  return item;
}

export function updateContent(id, patch) {
  const existing = getContent(id);
  if (!existing) return null;
  const updated = {
    ...existing,
    ...patch,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  };
  const safeId = path.basename(existing.id);
  fs.writeFileSync(path.join(CONTENTS_DIR, `${safeId}.json`), JSON.stringify(updated, null, 2), 'utf-8');
  return updated;
}

export function deleteContent(id) {
  ensureDirectories();
  const safeId = path.basename(id);
  const filePath = path.join(CONTENTS_DIR, `${safeId}.json`);
  if (!fs.existsSync(filePath)) return false;
  fs.unlinkSync(filePath);
  return true;
}

export function ensureSeedData(seedItems) {
  ensureDirectories();
  const files = fs.readdirSync(CONTENTS_DIR).filter((f) => f.endsWith('.json'));
  if (files.length === 0) {
    for (const item of seedItems) {
      saveContent(item);
    }
  }
}
