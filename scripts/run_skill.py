#!/usr/bin/env python3
"""Python CLI runner for ai-file-converter."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
