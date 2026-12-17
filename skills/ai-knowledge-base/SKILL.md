---
name: ai-knowledge-base
description: Structure internal wikis, help-center articles, FAQs, and RAG-ready documentation. Xây dựng kho tri thức nội bộ, tài liệu hướng dẫn và hệ thống FAQ chuẩn.
metadata:
  title: "AI Knowledge Base"
  group: "Global Bilingual"
  target_users: "Operations, Support, Engineering / Vận hành, Hỗ trợ, Kỹ thuật"
  menu_categories:
    - "Documents"
    - "Business"
  version: "1.0.0"
---

# AI Knowledge Base

Design and author clean, searchable internal wikis, customer help-center articles, troubleshooting FAQs, and self-contained RAG-ready documentation.
Thiết kế và biên soạn wiki nội bộ, bài viết trung tâm trợ giúp, câu hỏi thường gặp (FAQ) và tài liệu chuẩn RAG dễ tìm kiếm, dễ bảo trì.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Wiki & taxonomy design (Thiết kế cấu trúc wiki):**
  - Organize scattered SOPs, Notion/Confluence pages, or onboarding docs into a clear category hierarchy.
- **Help-center & SOP authoring (Viết tài liệu hướng dẫn & SOP):**
  - Turn raw notes, Slack threads, or engineering specs into step-by-step user or operator guides.
- **RAG-ready chunking (Chuẩn hóa tài liệu cho RAG/AI):**
  - Rewrite context-dependent docs into self-contained atomic articles with explicit entities, metadata, and clean headings.
- **Troubleshooting & FAQ systems (Xây dựng FAQ & Cây xử lý sự cố):**
  - Create symptom-cause-resolution flows and structured Q&A pairs for support teams.
- **Knowledge audit & freshness (Rà soát & cập nhật tri thức):**
  - Add ownership, tags, and review cadences to prevent stale documentation.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these context parameters before drafting:

1. **Source Material (Nguồn dữ liệu):**
   - Raw SOP, support tickets, product spec, or topic outline.
   - Quy trình thô, lịch sử ticket hỗ trợ, đặc tả sản phẩm hoặc dàn ý chủ đề.
2. **Target Audience (Đối tượng đọc):**
   - End-users (help center), internal ops/support, or engineers. Default to clear, jargon-light operational language.
   - Người dùng cuối, nhân sự vận hành/CSKH hoặc kỹ sư; ưu tiên ngôn ngữ rõ ràng, ít thuật ngữ ẩn.
3. **Article Type (Loại tài liệu):**
   - How-To Guide, Conceptual Overview, Troubleshooting Decision Tree, FAQ, or Taxonomy Map.
   - Hướng dẫn thao tác, tổng quan khái niệm, cây xử lý sự cố, FAQ hoặc sơ đồ phân loại.
4. **RAG & Search Optimization (Tối ưu tìm kiếm & RAG):**
   - Default to **atomic articles** (one core topic/intent per page).
   - Use explicit product, role, and feature names instead of vague pronouns ("it", "this", "that screen").
   - Mỗi bài viết chỉ giải quyết một chủ đề trọng tâm để truy xuất RAG đạt độ chính xác cao.
5. **Governance Metadata (Siêu dữ liệu quản trị):**
   - Include `Owner`, `Tags`, `Last Verified`, and `Review Cadence` (default: Quarterly / Hàng quý).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Define Taxonomy & Scope (Xác định phân loại & Phạm vi):**
   - Place the content into a shallow, predictable hierarchy (Category -> Subcategory -> Atomic Article, max 3 levels).
   - Ensure the title states the exact user intent or problem solved (e.g., "How to Reset 2FA" rather than "2FA Notes").
   - Avoid duplicating the same policy across multiple pages; link to a single source of truth instead.
2. **Structure for Scanability & RAG (Cấu trúc hóa dễ đọc & Chuẩn RAG):**
   - Open with a 2-3 sentence **TL;DR / Summary** that stands alone if retrieved as a search or RAG snippet.
   - Use descriptive H2/H3 headings, numbered steps for procedures, and bullet lists for prerequisites or rules.
   - Replace ambiguous references ("click there", "the previous step") with explicit UI labels, commands, or cross-links.
   - Keep each section focused on one sub-topic so chunked embeddings stay cohesive.
3. **Build Troubleshooting & FAQ Logic (Xây dựng luồng xử lý & FAQ):**
   - For issues, map **Symptom -> Likely Cause -> Step-by-Step Fix -> Escalation Path**.
   - For FAQs, pair exact natural-language questions with direct 1-3 sentence answers plus a link to deeper SOPs.
   - Include exact error strings or status codes where applicable so users can search verbatim.
4. **Attach Metadata & Freshness Cadence (Gắn thẻ & Chu kỳ rà soát):**
   - Add YAML/table frontmatter with `Category`, `Audience`, `Tags`, `Owner`, `Status`, and `Next Review Date`.
   - Flag any time-sensitive policy or pricing rule for quarterly verification.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver knowledge-base outputs in this standardized blueprint:

1. **Knowledge Metadata Header (Thẻ quản trị tri thức):**
   - Article ID/Slug, Category Path, Audience, Tags, Owner, Review Cadence.
   - Mã bài viết, đường dẫn danh mục, đối tượng đọc, thẻ tìm kiếm và chu kỳ rà soát.
2. **TL;DR / Atomic Summary (Tóm tắt độc lập chuẩn RAG):**
   - Self-contained summary answering who, what, and when.
   - Đoạn tóm tắt ngắn gọn đứng độc lập để công cụ tìm kiếm hoặc AI trích xuất chính xác.
3. **Core Body (Nội dung chính):**
   - Prerequisites -> Step-by-Step Procedure or Conceptual Breakdown -> Troubleshooting Decision Tree / FAQ.
   - Điều kiện tiên quyết -> Quy trình từng bước -> Cây xử lý sự cố hoặc danh sách FAQ.
4. **Related Links & Escalation (Liên kết liên quan & Leo thang hỗ trợ):**
   - Cross-references to sibling articles and clear escalation criteria (SLA, channel, required info).
   - Liên kết bài viết liên quan và hướng dẫn leo thang khi cần hỗ trợ chuyên sâu.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Confirm every article meets these quality gates:

- [ ] **Atomic & Self-Contained:** Each section/article makes sense standalone without relying on unstated context (RAG-friendly).
- [ ] **Shallow Taxonomy:** Navigation path is 3 levels or fewer with clear, non-overlapping category names.
- [ ] **Actionable Procedures:** Numbered steps use imperative verbs and exact UI/command labels.
- [ ] **Complete Troubleshooting:** Edge cases include both self-service fixes and an explicit escalation path.
- [ ] **Governance Present:** Owner, tags, and freshness review cadence are explicitly recorded.
- [ ] **Zero Ambiguous Pronouns:** Product, feature, and role names are stated explicitly for accurate search indexing.
- [ ] **Consistent Formatting:** Headings, callouts, and code/UI labels follow a uniform style across the wiki.
- [ ] **Template Alignment:** Output matches the EN/VI structures in [references/templates.md](./references/templates.md).
