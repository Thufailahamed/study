import archive from "../../../infrastructure/exam-archive/al-1997-2026.json";

export const physicsArchivePath = "/practice/physics-archive";
export const physicsArchiveFiles = new Map(archive.records.map(record => [record.id,record]));

export const physicsArchiveYears = archive.question_audits.flatMap(audit => {
  const record = physicsArchiveFiles.get(audit.paper_id);
  if (!record || record.subject !== "Physics" || record.medium !== "en" || record.year < 2020 || record.year > 2026) return [];
  const variant = record.id === "physics-2020-en-old-scheme" ? "Old" : record.syllabus_variant;
  const label = variant ? `${record.label_year} ${variant} Syllabus` : record.label_year;
  return [{record,audit,label,href:`${physicsArchivePath}?paper=${record.id}`}];
}).sort((a,b) => b.record.year-a.record.year || a.label.localeCompare(b.label));
