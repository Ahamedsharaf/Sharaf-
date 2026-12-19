// node content/verify-profile.mjs /path/to/cms-content.json
import fs from "node:fs";
import assert from "node:assert/strict";
import { updateProfile } from "./profile-2026-12.mjs";
const source = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const next = updateProfile(source);
const media = c => c.categories.map(k => [k.id, k.enabled, k.videos.map(v => [v.id,v.assetId,v.posterId,v.status,v.playbackEnabled])]);
assert.deepEqual(media(next), media(source));
assert.deepEqual(updateProfile(next), next);
assert.equal(next.experience.length, 5);
assert.equal(next.experience[0].company, "Aftermagic AI");
assert.equal(next.experience[1].company, "Orsen Labs");
assert.ok(next.site.footer.includes(next.site.profileLink));
assert.equal(next.site.navigation.find(n => n.label === "LinkedIn").href, next.site.profileLink);
assert.equal(next.site.navigation.find(n => n.label === "Email").href, "mailto:" + next.site.email);
assert.ok(!JSON.stringify(next).includes("safaathullah-ahamed"));
assert.ok(!JSON.stringify(next).includes("Short Flim"));
assert.equal(next.projects.length, new Set(next.projects.map(p=>p.slug)).size);
assert.equal(next.projects.length, new Set(next.projects.map(p=>p.sections[0].paragraphs[0])).size);
for (const p of source.projects) {
  const revised = next.projects.find(q => q.slug === p.slug);
  assert.ok(revised);
  assert.equal(revised.image, p.image);
  assert.equal(revised.published, p.published);
  assert.equal(revised.sortDate, new Date(revised.date+" UTC").toISOString().slice(0,10));
}
console.log("Verified migration, links, dates, projects, media and repeatability.");
