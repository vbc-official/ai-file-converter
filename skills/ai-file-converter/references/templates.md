# File Conversion Templates & Examples

## 1. English Example: Nested JSON to Flat CSV + SQL INSERT

### Source Input (JSON)
```json
[
  {
    "id": 101,
    "customer": { "name": "Alice Nguyen", "tier": "Pro" },
    "tags": ["annual", "priority"],
    "notes": "Requested invoice, \"Net-30\""
  },
  {
    "id": 102,
    "customer": { "name": "Bob Tran", "tier": null },
    "tags": [],
    "notes": null
  }
]
```

### Conversion Summary
- **Flow:** JSON -> CSV (RFC 4180, UTF-8) and ANSI SQL `INSERT` | **Records:** 2 rows

### Output A: CSV (UTF-8, RFC 4180)
```csv
id,customer.name,customer.tier,tags,notes
101,Alice Nguyen,Pro,"annual; priority","Requested invoice, ""Net-30"""
102,Bob Tran,,,
```

### Output B: SQL INSERT (PostgreSQL / ANSI)
```sql
INSERT INTO customer_records (id, customer_name, customer_tier, tags, notes)
VALUES
  (101, 'Alice Nguyen', 'Pro', 'annual; priority', 'Requested invoice, "Net-30"'),
  (102, 'Bob Tran', NULL, '', NULL);
```

### Schema & Edge-Case Notes
- Nested `customer` flattened with dot-notation in CSV and underscore-notation in SQL.
- Embedded comma and double quotes in `notes` escaped with `""` in CSV; `null` mapped to `NULL` in SQL.

---

## 2. Vietnamese Example: Markdown Table sang HTML & YAML

### Dữ liệu nguồn (Markdown)
```markdown
| Mã SP | Tên sản phẩm | Trạng thái | Giá (VND) |
| :--- | :--- | :--- | ---: |
| SP-01 | Lụa tơ tằm | Còn hàng | 1250000 |
| SP-02 | Khăn choàng | Hết hàng | 850000 |
```

### Tóm tắt chuyển đổi
- **Luồng:** Markdown Table -> Semantic HTML5 & YAML | **Số dòng:** 2 bản ghi | **Bảng mã:** UTF-8

### Đầu ra A: HTML5
```html
<table>
  <thead>
    <tr>
      <th>Mã SP</th>
      <th>Tên sản phẩm</th>
      <th>Trạng thái</th>
      <th>Giá (VND)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>SP-01</td>
      <td>Lụa tơ tằm</td>
      <td>Còn hàng</td>
      <td>1250000</td>
    </tr>
    <tr>
      <td>SP-02</td>
      <td>Khăn choàng</td>
      <td>Hết hàng</td>
      <td>850000</td>
    </tr>
  </tbody>
</table>
```

### Đầu ra B: YAML
```yaml
products:
  - ma_sp: "SP-01"
    ten_san_pham: "Lụa tơ tằm"
    trang_thai: "Còn hàng"
    gia_vnd: 1250000
  - ma_sp: "SP-02"
    ten_san_pham: "Khăn choàng"
    trang_thai: "Hết hàng"
    gia_vnd: 850000
```
