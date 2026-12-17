# AI Knowledge Base

> **EN:** Structure internal wikis, help-center articles, FAQs, and RAG-ready documentation | **VI:** Xây dựng kho tri thức nội bộ, tài liệu hướng dẫn và hệ thống FAQ chuẩn
> **Target Users / Đối tượng:** Operations, Support, Engineering / Vận hành, Hỗ trợ, Kỹ thuật | **Group:** Global Bilingual | **Categories:** `Documents, Business`

Structure internal wikis, help-center articles, FAQs, and RAG-ready documentation. Xây dựng kho tri thức nội bộ, tài liệu hướng dẫn và hệ thống FAQ chuẩn.

---

## When to Use / Khi nào sử dụng

- **Wiki & taxonomy design (Thiết kế cấu trúc wiki):**
- Organize scattered SOPs, Notion/Confluence pages, or onboarding docs into a clear category hierarchy.
- **Help-center & SOP authoring (Viết tài liệu hướng dẫn & SOP):**
- Turn raw notes, Slack threads, or engineering specs into step-by-step user or operator guides.
- **RAG-ready chunking (Chuẩn hóa tài liệu cho RAG/AI):**

## Workflow / Quy trình thực hiện

1. **Define Taxonomy & Scope (Xác định phân loại & Phạm vi):**
2. **Structure for Scanability & RAG (Cấu trúc hóa dễ đọc & Chuẩn RAG):**
3. **Build Troubleshooting & FAQ Logic (Xây dựng luồng xử lý & FAQ):**
4. **Attach Metadata & Freshness Cadence (Gắn thẻ & Chu kỳ rà soát):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-knowledge-base/SKILL.md](./skills/ai-knowledge-base/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-knowledge-base/references/templates.md](./skills/ai-knowledge-base/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-knowledge-base.git
```

### Antigravity (Plugin)
Copy `ai-knowledge-base/` into your plugins directory / Chép thư mục `ai-knowledge-base/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-knowledge-base\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-knowledge-base/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-knowledge-base/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-knowledge-base/SKILL.md` and bilingual templates in `skills/ai-knowledge-base/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Wiki & taxonomy design (Thiết kế cấu trúc wiki):"*
- *"Organize scattered SOPs, Notion/Confluence pages, or onboarding docs into a clear category hierarchy"*
- *"Help-center & SOP authoring (Viết tài liệu hướng dẫn & SOP):"*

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
