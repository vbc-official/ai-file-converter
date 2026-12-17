#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
