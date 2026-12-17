#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-knowledge-base",
  "title": "AI Knowledge Base - Structure internal wikis, help-center articles, FAQs, and RAG-ready documentation | Xây dựng kho tri thức nội bộ, tài liệu hướng dẫn và hệ thống FAQ chuẩn",
  "description": "Structure internal wikis, help-center articles, FAQs, and RAG-ready documentation. Xây dựng kho tri thức nội bộ, tài liệu hướng dẫn và hệ thống FAQ chuẩn. Target: Operations, Support, Engineering / Vận hành, Hỗ trợ, Kỹ thuật.",
  "prompts": [
    "Wiki & taxonomy design (Thiết kế cấu trúc wiki):",
    "Organize scattered SOPs, Notion/Confluence pages, or onboarding docs into a clear category hierarchy",
    "Help-center & SOP authoring (Viết tài liệu hướng dẫn & SOP):"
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
