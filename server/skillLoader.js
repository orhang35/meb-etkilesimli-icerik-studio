import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILLS_DIR = path.resolve(__dirname, '..', '.agents', 'skills');

function parseSkillFile(filePath, folderName) {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    let name = folderName;
    let description = '';
    let body = raw;

    const fmMatch = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$/);
    if (fmMatch) {
      const fm = fmMatch[1];
      body = fmMatch[2].trim();
      const nameMatch = fm.match(/^name:\s*(.+)$/m);
      const descMatch = fm.match(/^description:\s*(.+)$/m);
      if (nameMatch) name = nameMatch[1].trim().replace(/^["']|["']$/g, '');
      if (descMatch) description = descMatch[1].trim().replace(/^["']|["']$/g, '');
    }

    return {
      id: folderName,
      name,
      description,
      bytes: raw.length,
      body
    };
  } catch {
    return null;
  }
}

export function listInstalledSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const skills = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillPath = path.join(SKILLS_DIR, entry.name, 'SKILL.md');
    if (!fs.existsSync(skillPath)) continue;
    const parsed = parseSkillFile(skillPath, entry.name);
    if (parsed) {
      skills.push({
        id: parsed.id,
        name: parsed.name,
        description: parsed.description,
        bytes: parsed.bytes
      });
    }
  }
  return skills;
}

function readSkillExcerpt(skillId, maxChars = 2200) {
  const skillPath = path.join(SKILLS_DIR, skillId, 'SKILL.md');
  if (!fs.existsSync(skillPath)) return '';
  const parsed = parseSkillFile(skillPath, skillId);
  if (!parsed || !parsed.body) return '';

  // Gereksiz tekrarlı boşlukları temizleyip özlü kuralları al
  const cleaned = parsed.body.replace(/\n{3,}/g, '\n\n').trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars)}\n...`;
}

export function getSkillContextForGeneration({ gameType = 'stage16x9', visualStyle = 'svg_rich' }) {
  const selectedIds = ['frontend-design', 'meb-svg-stage-design'];

  if (['sim3d', 'content3d', 'anim3d'].includes(gameType)) {
    selectedIds.push('threejs-skills');
  } else if (['sim2d', 'anim2d', 'chart'].includes(gameType) || visualStyle === 'canvas_rich') {
    selectedIds.push('canvas-design');
  }

  const sections = [];
  for (const id of selectedIds) {
    const excerpt = readSkillExcerpt(id, id === 'threejs-skills' ? 2400 : 1800);
    if (excerpt) {
      sections.push(`### AKTİF TASARIM SKILL: ${id}\n${excerpt}`);
    }
  }

  if (sections.length === 0) return '';
  return `\n=== YÜKLÜ TASARIM VE MÜHENDİSLİK SKILL KURALLARI ===\n${sections.join('\n\n')}\n`;
}
