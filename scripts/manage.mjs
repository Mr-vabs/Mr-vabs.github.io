#!/usr/bin/env node
// Little helper so you never have to hand-edit big JSON on a phone keyboard.
//
//   npm run projects -- list
//   npm run projects -- add
//   npm run projects -- hide <id>      npm run projects -- show <id>
//   npm run projects -- move <id> <position>
//   npm run projects -- remove <id>
//   npm run projects -- check          (are all your live/repo links still alive?)
//   npm run projects -- yoe            (what the site calculates for years of experience)
//   npm run check                      (= validate every data file)

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { computeYoe, sortByOrder } from "../src/lib/shared.js";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data");
const file = (n) => path.join(dir, `${n}.json`);
const read = (n) => {
  const raw = fs.readFileSync(file(n), "utf8");
  try {
    return JSON.parse(raw);
  } catch (error) {
    const message = String(error?.message ?? error);
    const position = Number(message.match(/position (\\d+)/i)?.[1]);
    if (Number.isFinite(position)) {
      const before = raw.slice(0, position);
      const line = before.split("\\n").length;
      const column = position - before.lastIndexOf("\\n");
      error.message = `${message} (line ${line}, column ${column})`;
    }
    throw error;
  }
};

/** pretty JSON, but keep short string arrays on one line so files stay phone-friendly */
const pretty = (v) =>
  JSON.stringify(v, null, 2).replace(/\[\s*((?:"(?:[^"\\\n]|\\.)*",?\s*)+)\]/g, (_, inner) => {
    const items = inner.match(/"(?:[^"\\\n]|\\.)*"/g) ?? [];
    const one = `[${items.join(", ")}]`;
    return one.length < 90 ? one : _;
  });

const loadProjects = () => sortByOrder(read("projects"));
const saveProjects = (list) => {
  list.forEach((p, i) => (p.order = (i + 1) * 10)); // file order == site order
  const withOrderFirst = list.map(({ id, order, ...rest }) => ({ id, order, ...rest }));
  fs.writeFileSync(file("projects"), pretty(withOrderFirst) + "\n");
};
const find = (list, id) => {
  const p = list.find((x) => x.id === id);
  if (!p) { console.error(`✗ No project with id "${id}". Run: npm run projects -- list`); process.exit(1); }
  return p;
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ───────────────────────── validate ───────────────────────── */
function validate() {
  const errors = [];
  const warns = [];
  const err = (m) => errors.push(m);
  const ym = /^\d{4}-(0[1-9]|1[0-2])$/;
  const url = (v) => { try { return ["http:", "https:"].includes(new URL(v).protocol); } catch { return false; } };

  const data = {};
  for (const n of ["profile", "experience", "education", "skills", "projects", "achievements"]) {
    try { data[n] = read(n); }
    catch (e) { err(`${n}.json is not valid JSON → ${e.message}  (usually a missing comma or quote)`); }
  }
  if (errors.length) return { errors, warns };

  const { profile, experience, education, skills, projects, achievements } = data;
  for (const k of ["name", "firstName", "lastName", "avatar", "bio", "roles", "settings", "chapters", "resume", "contact", "social", "openToWork", "yoe"])
    if (profile[k] === undefined) err(`profile.json: missing "${k}"`);

  const ids = (arr, label) => {
    const seen = new Set();
    arr.forEach((x, i) => {
      if (!x.id) err(`${label}[${i}]: missing "id"`);
      else if (seen.has(x.id)) err(`${label}: duplicate id "${x.id}"`);
      seen.add(x.id);
    });
  };
  ids(experience, "experience"); ids(education, "education"); ids(projects, "projects"); ids(achievements, "achievements");

  for (const [label, value] of [
    ["website", profile.website],
    ["avatar", profile.avatar],
    ["GitHub", profile.social?.github],
    ["LinkedIn", profile.social?.linkedin],
  ]) {
    if (value && !url(value)) err(`profile.json: "${label}" must be a valid http(s) URL`);
  }

  experience.forEach((j) => {
    for (const k of ["role", "company", "start", "bullets"]) if (!j[k]) err(`experience "${j.id}": missing "${k}"`);
    if (j.start && !ym.test(j.start)) err(`experience "${j.id}": start must look like 2024-04 (got "${j.start}")`);
    if (j.end !== null && j.end !== undefined && !ym.test(j.end)) err(`experience "${j.id}": end must be 2024-04 style or null (got "${j.end}")`);
    if (j.end === undefined) err(`experience "${j.id}": add "end": null for your current job`);
    if (j.start && j.end && j.end < j.start) err(`experience "${j.id}": end is before start`);
  });
  education.forEach((e) => {
    for (const k of ["degree", "institution", "start"]) if (!e[k]) err(`education "${e.id}": missing "${k}"`);
    if (e.start && !ym.test(e.start)) err(`education "${e.id}": start must look like 2019-08`);
    if (e.end !== null && e.end !== undefined && !ym.test(e.end)) err(`education "${e.id}": end must be 2022-08 style or null`);
    if (e.start && e.end && e.end < e.start) err(`education "${e.id}": end is before start`);
  });
  skills.forEach((g, i) => {
    if (!g.title) err(`skills[${i}]: missing "title"`);
    if (!Array.isArray(g.items)) err(`skills[${i}]: "items" must be a list`);
  });
  projects.forEach((p) => {
    for (const k of ["title", "summary"]) if (!p[k]) err(`projects "${p.id}": missing "${k}"`);
    for (const k of ["repo", "live"]) if (p[k] && !url(p[k])) err(`projects "${p.id}": "${k}" is not a valid http(s) link`);
    if (p.tags && !Array.isArray(p.tags)) err(`projects "${p.id}": "tags" must be a list like ["React", "Node"]`);
    if (/^TODO/i.test(p.summary) && !p.hidden) warns.push(`projects "${p.id}": still has a TODO summary but is visible`);
  });
  achievements.forEach((a) => {
    for (const k of ["title", "text"]) if (!a[k]) err(`achievements "${a.id}": missing "${k}"`);
    if (a.date && !ym.test(a.date)) err(`achievements "${a.id}": date must look like 2021-10`);
    if (a.onTimeline && !a.date) err(`achievements "${a.id}": "onTimeline" needs a "date"`);
  });
  if (!projects.some((p) => !p.hidden)) warns.push("every project is hidden");
  return { errors, warns };
}

/* ───────────────────────── commands ───────────────────────── */
const [cmd, a1, a2] = process.argv.slice(2);

if (cmd === "validate") {
  const { errors, warns } = validate();
  warns.forEach((w) => console.warn("⚠ " + w));
  if (errors.length) {
    errors.forEach((e) => console.error("✗ " + e));
    console.error(`\n${errors.length} problem(s) found — fix them before pushing.`);
    process.exit(1);
  }
  console.log("✓ All data files look good.");
}

else if (cmd === "list") {
  loadProjects().forEach((p, i) =>
    console.log(`${String(i + 1).padStart(2)}. ${p.hidden ? "[hidden] " : p.featured ? "★ " : "  "}${p.title}   (${p.id})`));
}

else if (cmd === "hide" || cmd === "show") {
  const list = loadProjects();
  const p = find(list, a1);
  if (cmd === "hide") p.hidden = true; else delete p.hidden;
  saveProjects(list);
  console.log(`✓ ${p.title} is now ${cmd === "hide" ? "hidden" : "visible"}.`);
}

else if (cmd === "move") {
  const list = loadProjects();
  const p = find(list, a1);
  const pos = Math.min(Math.max(parseInt(a2, 10) || 1, 1), list.length);
  list.splice(list.indexOf(p), 1);
  list.splice(pos - 1, 0, p);
  saveProjects(list);
  console.log(`✓ ${p.title} moved to position ${pos}.`);
}

else if (cmd === "remove") {
  const list = loadProjects();
  const p = find(list, a1);
  saveProjects(list.filter((x) => x !== p));
  console.log(`✓ Removed ${p.title}. (Prefer "hide" if you may want it back.)`);
}

else if (cmd === "add") {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = async (q, def = "") => ((await rl.question(def ? `${q} [${def}]: ` : `${q}: `)).trim() || def);
  const title = await ask("Title");
  if (!title) { console.error("Title is required."); process.exit(1); }
  const list = loadProjects();
  let id = slug(title), n = 2;
  while (list.some((p) => p.id === id)) id = `${slug(title)}-${n++}`;
  const p = { id, title };
  p.category = await ask("Category (Frontend / Full-stack / Infra / Automation / …)", "Frontend");
  p.summary = await ask("One-line summary");
  const why = await ask("Why did you build it? (optional)");
  const repo = await ask("GitHub repo URL (optional)");
  const live = await ask("Live URL (optional)");
  const tags = await ask("Tags, comma separated (optional)");
  const featured = (await ask("Featured? (y/N)", "n")).toLowerCase().startsWith("y");
  const pos = parseInt(await ask("Position in list (1 = first)", "1"), 10) || 1;
  rl.close();
  if (why) p.why = why;
  if (repo) p.repo = repo;
  if (live) p.live = live;
  if (tags) p.tags = tags.split(",").map((t) => t.trim()).filter(Boolean);
  if (featured) p.featured = true;
  list.splice(Math.min(Math.max(pos, 1), list.length + 1) - 1, 0, p);
  saveProjects(list);
  const { errors } = validate();
  if (errors.length) { errors.forEach((e) => console.error("✗ " + e)); process.exit(1); }
  console.log(`✓ Added "${title}" at position ${pos}. Now: git add -A && git commit -m "add project" && git push`);
}

else if (cmd === "check") {
  const list = loadProjects().filter((p) => !p.hidden);
  console.log(`Checking links for ${list.length} visible projects…\n`);
  const ping = async (u) => {
    try {
      const res = await fetch(u, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(10000) });
      return res.status;
    } catch (e) { return e.name === "TimeoutError" ? "timeout" : "unreachable"; }
  };
  for (const p of list) {
    for (const k of ["live", "repo"]) {
      if (!p[k]) continue;
      const s = await ping(p[k]);
      const ok = typeof s === "number" && s < 400;
      console.log(`${ok ? "✓" : "✗"} ${String(s).padEnd(11)} ${p.title} → ${k}  ${ok ? "" : p[k]}`);
    }
  }
  console.log('\nTip: a dead "live" link? Remove that line, or run: npm run projects -- hide <id>');
}

else if (cmd === "yoe") {
  const jobs = read("experience");
  const cfg = read("profile").yoe;
  const y = computeYoe(jobs, cfg);
  console.log(`Years of experience → shown as "${y.label}" (${y.exact}, ${y.months} months, mode: ${cfg.mode})`);
}

else {
  console.log(`Usage:
  npm run check                          validate all data files
  npm run projects -- list               show projects in site order
  npm run projects -- add                add a project (asks questions)
  npm run projects -- hide <id>          hide a project (keeps the data)
  npm run projects -- show <id>          un-hide
  npm run projects -- move <id> <n>      move to position n
  npm run projects -- remove <id>        delete permanently
  npm run projects -- check              ping every live/repo link
  npm run projects -- yoe                preview years of experience`);
}
