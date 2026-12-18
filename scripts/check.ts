import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

const root = resolve(import.meta.dir, "..");
const skillsRoot = join(root, "skills");
const problems: string[] = [];
const dependencies = new Map<string, Set<string>>();

type Skill = { theme: string; name: string; dir: string };

function directories(path: string): string[] {
  return readdirSync(path, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

function markdownFiles(path: string): string[] {
  return readdirSync(path, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => join(entry.parentPath, entry.name));
}

type Header = {
  name?: string;
  description?: string;
  "disable-model-invocation"?: boolean;
  metadata?: { requires?: string };
};

function parseYaml<T>(file: string, content: string): T | undefined {
  try {
    return Bun.YAML.parse(content) as T;
  } catch {
    problems.push(`${relative(root, file)}: invalid YAML`);
  }
}

function checkSkill(skill: Skill): void {
  const skillFile = join(skill.dir, "SKILL.md");
  if (!existsSync(skillFile)) return void problems.push(`${skill.theme}/${skill.name}: missing SKILL.md`);
  const content = readFileSync(skillFile, "utf8");
  const where = relative(root, skillFile);
  const front = /^---\n([\s\S]*?)\n---\n/.exec(content)?.[1];
  const header = front ? parseYaml<Header>(skillFile, front) : undefined;
  if (header?.name !== skill.name) problems.push(`${where}: frontmatter name must be ${skill.name}`);
  if (typeof header?.description !== "string" || !header.description.trim()) problems.push(`${where}: frontmatter needs a description`);
  const file = join(skill.dir, "agents/openai.yaml");
  const codex = existsSync(file)
    ? parseYaml<{ policy?: { allow_implicit_invocation?: boolean } }>(file, readFileSync(file, "utf8"))
    : undefined;
  if ((header?.["disable-model-invocation"] === true) !== (codex?.policy?.allow_implicit_invocation === false)) {
    problems.push(`${where}: match disable-model-invocation with policy.allow_implicit_invocation in agents/openai.yaml`);
  }
  const requires = header?.metadata?.requires ?? "";
  if (typeof requires !== "string") return void problems.push(`${where}: metadata.requires must be a space-separated string`);
  const names = new Set(requires.split(/\s+/).filter(Boolean));
  for (const name of names) {
    if (!/^[a-z0-9-]+$/.test(name) || name === skill.name) problems.push(`${where}: invalid dependency ${name}`);
  }
  dependencies.set(skill.name, names);
}

// A skill link that leaves its theme breaks for plugin installs, which copy one theme at a time.
// The theme README is repository documentation, so it may link to other themes.
function checkLinks(file: string, theme: string): void {
  const content = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const themeDir = join(skillsRoot, theme);
  const mayLeaveTheme = file === join(themeDir, "README.md");
  const caller = relative(themeDir, file).split("/")[0]!;
  for (const match of content.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1]!.split("#")[0]!;
    if (!target || /^[a-z]+:/.test(target) || target.startsWith("<")) continue;
    const resolved = resolve(dirname(file), target);
    const where = relative(root, file);
    const name = relative(themeDir, resolved).split("/")[0]!;
    if (!existsSync(resolved)) problems.push(`${where}: broken link ${match[1]}`);
    else if (!mayLeaveTheme && name === "..") problems.push(`${where}: link ${match[1]} leaves the ${theme} theme; name the skill instead`);
    else if (!mayLeaveTheme && caller !== name && !file.endsWith("/UPSTREAM.md") && !dependencies.get(caller)?.has(name)) {
      problems.push(`${where}: add ${name} to metadata.requires of ${caller}`);
    }
  }
}

function checkMarketplace(themes: string[]): void {
  const marketplace = JSON.parse(readFileSync(join(root, ".claude-plugin/marketplace.json"), "utf8"));
  const sources = marketplace.plugins.map((plugin: { source: string }) => plugin.source).sort();
  const expected = themes.map((theme) => `./skills/${theme}`);
  if (JSON.stringify(sources) !== JSON.stringify(expected)) problems.push(`marketplace.json plugins ${sources.join(", ")} must match themes ${expected.join(", ")}`);
}

function checkThemeReadme(theme: string, skills: Skill[]): void {
  const readme = join(skillsRoot, theme, "README.md");
  if (!existsSync(readme)) return void problems.push(`${theme}: missing README.md`);
  const content = readFileSync(readme, "utf8");
  for (const skill of skills) if (!content.includes(`./${skill.name}/SKILL.md`)) problems.push(`${theme}/README.md: does not list ${skill.name}`);
}

// This repository is public. A value that only makes sense inside a company or one person's setup
// belongs in the user's private agent instructions, so these shapes fail the check.
const privateShapes: [RegExp, string][] = [
  [/\b[a-z0-9-]+\.slack\.com\/(archives|docs|files|team)\//i, "a Slack workspace link"],
  [/\b[CDGU]0(?=[0-9A-Z]*[0-9])(?=[0-9A-Z]*[A-Z])[0-9A-Z]{8,10}\b/, "a Slack channel or user ID"],
  [/\bINC-\d+\b/, "an incident number"],
  [/\bposthog\.dev\b|\.ts\.net\b|\bdevbox-[a-z]+-[0-9a-z]+\b/i, "an internal hostname"],
  [/op:\/\/(?!<)/, "a real 1Password reference"],
  [/\b(ghp_|gho_|github_pat_|phx_|phc_|phs_|xox[abprs]-|sk-ant-|AKIA)[A-Za-z0-9_-]{8,}/, "a token"],
  [/\b(team|project)_?id\s*[=:]\s*\d+|\/project\/\d+\//i, "a team or project ID"],
];

// Names of private repositories, as the first 16 hex digits of the SHA-256 of the lowercase name, so
// this public file does not publish them.
const privateNameHashes = new Set(["37f2561ebf4cacdf", "b1ee202acdcdf93c", "41d218cd694ddd71", "f57e5004f0c590ce"]);
const nameHash = (word: string) => createHash("sha256").update(word.toLowerCase()).digest("hex").slice(0, 16);
const namesPrivateRepo = (line: string) => (line.match(/[\w./-]+/g) ?? []).some((word) => privateNameHashes.has(nameHash(word.replace(/[./-]+$/, ""))));

function checkPrivateData(): void {
  const listed = spawnSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).stdout.split("\0").filter(Boolean);
  for (const path of listed) {
    if (path === "bun.lock" || path === "scripts/check.ts" || !existsSync(join(root, path))) continue;
    const lines = readFileSync(join(root, path), "utf8").split("\n");
    lines.forEach((line, index) => {
      for (const [shape, what] of privateShapes) if (shape.test(line)) problems.push(`${path}:${index + 1}: ${what}; keep it in the user's private agent instructions`);
      if (namesPrivateRepo(line)) problems.push(`${path}:${index + 1}: a private repository; keep it in the user's private agent instructions`);
    });
  }
}

const themes = directories(skillsRoot);
const seen = new Map<string, string>();
for (const theme of themes) {
  const skills = directories(join(skillsRoot, theme)).map((name) => ({ theme, name, dir: join(skillsRoot, theme, name) }));
  for (const skill of skills) {
    if (seen.has(skill.name)) problems.push(`${skill.name}: in both ${seen.get(skill.name)} and ${theme}`);
    seen.set(skill.name, theme);
    checkSkill(skill);
  }
  for (const file of markdownFiles(join(skillsRoot, theme))) checkLinks(file, theme);
  checkThemeReadme(theme, skills);
}
checkMarketplace(themes);
checkPrivateData();

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Checked ${seen.size} skills in ${themes.length} themes.`);
