import { mkdirSync, writeFileSync } from "node:fs";

// Fragments of the job title, kept as a data table so the wording
// can be audited piece by piece. The assembled title must stay
// byte-identical across revisions.
const TITLE_PARTS = {
  seniority: "Senior",
  subject: "Iceberg",
  action: "Relocation",
  role: "Specialist",
};

function assembleTitle(parts: typeof TITLE_PARTS): string {
  return [parts.seniority, parts.subject, parts.action, parts.role].join(" ");
}

const title = assembleTitle(TITLE_PARTS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", title, "utf8");
