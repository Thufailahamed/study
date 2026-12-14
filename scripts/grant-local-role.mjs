import { execFileSync } from "node:child_process";

const [email, role] = process.argv.slice(2);
const roles = ["content_author", "academic_reviewer", "platform_admin"];
if (!email || !/^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+$/.test(email) || !roles.includes(role)) {
  throw new Error("Supply an existing local email and one of content_author, academic_reviewer, platform_admin.");
}
const sql = `INSERT OR IGNORE INTO user_role(user_id,role) SELECT id,'${role}' FROM user WHERE lower(email)=lower('${email}');`;
execFileSync("pnpm",["--filter","@study/api","exec","wrangler","d1","execute","DB","--local","--command",sql],{stdio:"inherit"});
