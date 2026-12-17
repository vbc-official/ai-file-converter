---
name: ai-file-converter
description: Convert data and documents cleanly across Markdown, CSV, JSON, YAML, HTML, and SQL. Chuyển đổi chuẩn xác định dạng tệp và dữ liệu giữ nguyên cấu trúc.
metadata:
  title: "AI File Converter"
  group: "Global Bilingual"
  target_users: "Developers, Analysts, Office Staff / Lập trình viên, Văn phòng"
  menu_categories:
    - "Documents"
    - "Development"
    - "Automation"
  version: "1.0.0"
---

# AI File Converter

Convert structured data and formatted documents across Markdown, CSV, JSON, YAML, HTML, and SQL without losing schema, encoding, or hierarchy.
Chuyển đổi dữ liệu có cấu trúc và tài liệu định dạng giữa Markdown, CSV, JSON, YAML, HTML và SQL mà không làm mất lược đồ, bảng mã hay cấu trúc phân cấp.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Data format migration (Chuyển đổi định dạng dữ liệu):**
  - Transform JSON or YAML payloads into flat CSV tables.
  - Convert CSV spreadsheets into typed JSON arrays, YAML configs, or SQL `INSERT` statements.
- **Document & table conversion (Chuyển đổi tài liệu & bảng):**
  - Convert Markdown tables and rich sections to clean semantic HTML5.
  - Extract HTML tables into Markdown or CSV without losing column alignment.
- **Nested-to-flat normalization (Chuẩn hóa dữ liệu lồng nhau):**
  - Flatten nested JSON/YAML objects into dot-notation CSV columns while preserving array or null semantics.
- **Bulk SQL seeding (Tạo dữ liệu SQL):**
  - Turn structured CSV/JSON records into dialect-safe SQL `INSERT` scripts with proper escaping and `NULL` handling.
- **Round-trip cleanup (Làm sạch & đối chiếu):**
  - Repair malformed delimiters, inconsistent quotes, or broken UTF-8 characters during format conversion.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather the following inputs before converting, applying smart defaults when omitted:

1. **Source Content & Format (Dữ liệu nguồn & Định dạng):**
   - Raw snippet, file path, or table. Auto-detect format if unspecified.
2. **Target Format (Định dạng đích):**
   - Markdown, CSV, JSON, YAML, HTML, or SQL.
3. **Encoding & Delimiter Rules (Bảng mã & Ký tự phân tách):**
   - Default to UTF-8 (no BOM unless Excel compatibility is explicitly requested).
   - Default to standard comma `,` for CSV with RFC 4180 double-quote escaping.
4. **Flattening & Null Policy (Quy tắc làm phẳng & Giá trị rỗng):**
   - Nested objects: default to dot-notation (`user.address.city`) when targeting CSV, or underscore-notation (`user_address_city`) for SQL columns.
   - Arrays in flat targets: default to semicolon-joined (`; `) for human-readable CSV, or JSON-stringified when round-trip fidelity is required.
   - Empty/missing values: preserve as `null` in JSON/YAML, empty cell in CSV, and `NULL` in SQL.
5. **SQL Dialect (Hệ quản trị SQL - nếu có):**
   - Default to ANSI SQL / PostgreSQL (`'single-quote'` escaping with `''`) unless MySQL or SQLite is specified.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Inspect Source Schema & Encoding (Kiểm tra lược đồ & bảng mã nguồn):**
   - Identify root type (array of objects, single record, document tree, or tabular rows).
   - Detect special characters, Vietnamese diacritics, embedded newlines, quotes, and mixed data types.
2. **Normalize & Map Structure (Chuẩn hóa & Ánh xạ cấu trúc):**
   - Standardize column/key order across all records so sparse objects do not shift columns.
   - Apply flattening rules for nested JSON/YAML into tabular targets, or group flat keys back into objects when converting CSV to JSON/YAML.
   - Preserve numeric, boolean, and date/ISO-8601 string types where supported by the target format.
3. **Apply Format-Specific Escaping (Áp dụng quy tắc thoát ký tự theo định dạng):**
   - **CSV:** Quote fields containing commas, double quotes (`""`), or embedded newlines.
   - **JSON:** Strict double quotes, valid UTF-8, no trailing commas, preserve numeric/boolean types.
   - **YAML:** Quote strings that look like booleans (`yes`, `no`, `on`), numbers, or contain colons `: ` to prevent type coercion bugs.
   - **HTML:** Use semantic tags (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`) and escape `<`, `>`, `&`.
   - **SQL:** Escape single quotes as `''`, wrap identifiers safely if needed, and batch multi-row `INSERT` statements cleanly.
4. **Execute Round-Trip Validation (Kiểm chứng khứ hồi):**
   - Verify record count, header/key completeness, type fidelity, and UTF-8 integrity (especially Vietnamese accents).
   - Flag any lossy transformations (e.g., nested arrays flattened into CSV) explicitly in a conversion note.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present every conversion using this predictable structure:

1. **Conversion Summary (Tóm tắt chuyển đổi):**
   - Source format -> Target format, record/row count, encoding (`UTF-8`), and key mapping notes.
   - Tóm tắt định dạng nguồn -> đích, số lượng bản ghi, bảng mã và quy tắc ánh xạ chính.
2. **Converted Output (Kết quả chuyển đổi):**
   - Complete, copy-ready code block in the target format (`json`, `csv`, `yaml`, `markdown`, `html`, or `sql`).
   - Toàn bộ dữ liệu đầu ra hoàn chỉnh, sẵn sàng sao chép hoặc lưu thành tệp.
3. **Schema & Edge-Case Notes (Ghi chú lược đồ & Ngoại lệ):**
   - Bullet list of flattened keys, type coercions, `NULL` mappings, or escaping adjustments applied.
   - Liệt kê các khóa đã làm phẳng, chuyển đổi kiểu dữ liệu, xử lý `NULL` hoặc thoát ký tự đặc biệt.
4. **Round-Trip Check (Kiểm tra toàn vẹn):**
   - Quick confirmation of row count match, diacritic preservation, and syntax validity.
   - Xác nhận khớp số dòng, bảo toàn dấu tiếng Việt và tính hợp lệ cú pháp.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Before delivering the converted output, verify every item below:

- [ ] **Zero Data Loss / Explicit Loss Note:** All source rows and fields are present, or any unavoidable lossy flattening is documented.
- [ ] **UTF-8 & Diacritics Intact:** Vietnamese characters and special symbols render cleanly without mojibake.
- [ ] **Strict Syntax Validity:** Output parses cleanly under standard JSON, YAML, RFC 4180 CSV, HTML5, or ANSI SQL rules.
- [ ] **Consistent Escaping:** Quotes, commas, newlines, and colons are properly escaped for the target format.
- [ ] **Type Fidelity:** Numbers, booleans, and `null`/`NULL` values are not accidentally converted into plain strings unless required by CSV/HTML.
- [ ] **Consistent Column & Key Order:** Sparse records align cleanly under the same header or key sequence.
- [ ] **Safe SQL Identifiers:** Table and column names in SQL `INSERT` statements avoid unquoted reserved keywords.
- [ ] **Template Alignment:** Output structure and edge-case handling follow [references/templates.md](./references/templates.md).
