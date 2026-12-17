# AI File Converter

> **EN:** Convert data and documents cleanly across Markdown, CSV, JSON, YAML, HTML, and SQL | **VI:** Chuyển đổi chuẩn xác định dạng tệp và dữ liệu giữ nguyên cấu trúc
> **Target Users / Đối tượng:** Developers, Analysts, Office Staff / Lập trình viên, Văn phòng | **Group:** Global Bilingual | **Categories:** `Documents, Development, Automation`

Convert data and documents cleanly across Markdown, CSV, JSON, YAML, HTML, and SQL. Chuyển đổi chuẩn xác định dạng tệp và dữ liệu giữ nguyên cấu trúc.

---

## When to Use / Khi nào sử dụng

- **Data format migration (Chuyển đổi định dạng dữ liệu):**
- Transform JSON or YAML payloads into flat CSV tables.
- Convert CSV spreadsheets into typed JSON arrays, YAML configs, or SQL `INSERT` statements.
- **Document & table conversion (Chuyển đổi tài liệu & bảng):**
- Convert Markdown tables and rich sections to clean semantic HTML5.

## Workflow / Quy trình thực hiện

1. **Inspect Source Schema & Encoding (Kiểm tra lược đồ & bảng mã nguồn):**
2. **Normalize & Map Structure (Chuẩn hóa & Ánh xạ cấu trúc):**
3. **Apply Format-Specific Escaping (Áp dụng quy tắc thoát ký tự theo định dạng):**
4. **Execute Round-Trip Validation (Kiểm chứng khứ hồi):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-file-converter/SKILL.md](./skills/ai-file-converter/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-file-converter/references/templates.md](./skills/ai-file-converter/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-file-converter.git
```

### Antigravity (Plugin)
Copy `ai-file-converter/` into your plugins directory / Chép thư mục `ai-file-converter/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-file-converter\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-file-converter/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-file-converter/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-file-converter/SKILL.md` and bilingual templates in `skills/ai-file-converter/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Data format migration (Chuyển đổi định dạng dữ liệu):"*
- *"Transform JSON or YAML payloads into flat CSV tables"*
- *"Convert CSV spreadsheets into typed JSON arrays, YAML configs, or SQL INSERT statements"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
