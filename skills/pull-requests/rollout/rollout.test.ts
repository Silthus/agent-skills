import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("./SKILL.md", import.meta.url), "utf8");

function section(title: string) {
  return skill.split(`## ${title}\n`)[1]!.split("\n## ")[0]!.replace(/\s+/g, " ");
}

test("timeouts and retries trigger tracing before a Hold", () => {
  const check = section("Check");
  expect(check).toMatch(/on any error[^.]*authorized read-only triage[^.]*before a Hold/i);
  expect(check).toMatch(/never ask for permission[^.]*or which trace/i);
  expect(check).toMatch(/AI processing rules before each read/i);
  expect(check).toMatch(/start with PostHog MCP.*APM Logs/i);
  expect(check).toContain("original failure from retries");
});

test("a scheduled check can page and keep tracing without asking for priorities", () => {
  const settle = section("Settle between checks");
  expect(settle).not.toContain("Otherwise ask with the question tool");
  expect(settle).toContain("watch only, change no flag");
  const prompt = settle.split("```text")[1]!.split("```")[0]!;
  expect(prompt).toMatch(/stop, page and escalation rules immediately/i);
  expect(prompt).toMatch(/root cause[^.]*authorized read-only/i);
  expect(prompt).toMatch(/PostHog MCP and APM.*AI processing.*approval/i);
  expect(prompt).toMatch(/never ask whether to investigate or which trace/i);
  expect(prompt).toMatch(/ask only for a decision[^.]*question tool/i);
});

test("a missing span still leaves a diagnosis and a way to verify it", () => {
  const decision = section("Before you ask");
  expect(decision).toMatch(/best supported diagnosis[^.]*missing observation[^.]*span to add/i);
  expect(decision).toMatch(/evidence[^.]*confidence[^.]*options[^.]*recommendation first/i);
});
