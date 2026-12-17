import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-file-converter",
  "title": "AI File Converter - Convert data and documents cleanly across Markdown, CSV, JSON, YAML, HTML, and SQL | Chuyển đổi chuẩn xác định dạng tệp và dữ liệu giữ nguyên cấu trúc",
  "description": "Convert data and documents cleanly across Markdown, CSV, JSON, YAML, HTML, and SQL. Chuyển đổi chuẩn xác định dạng tệp và dữ liệu giữ nguyên cấu trúc. Target: Developers, Analysts, Office Staff / Lập trình viên, Văn phòng.",
  "prompts": [
    "Data format migration (Chuyển đổi định dạng dữ liệu):",
    "Transform JSON or YAML payloads into flat CSV tables",
    "Convert CSV spreadsheets into typed JSON arrays, YAML configs, or SQL INSERT statements"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
