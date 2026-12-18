import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const skill = readFileSync(new URL("./SKILL.md", import.meta.url), "utf8");
const stops = skill.split("## Stops\n")[1]!.split("\n## ")[0]!;
const rows = stops.split("\n").filter(line => line.startsWith("| ")).map(line => line.split("|").map(cell => cell.trim()));

test.each([
  ["draft PR", "Draft", "Forecast only"],
  ["create a draft PR", "Draft", "Forecast only"],
  ["ready PR", "Ready", "only if the mode"],
  ["ship it", "Merge", "Person only"],
  ["stamp it, draft PR", "Ready", "never merge"],
  ["stamp it, create a draft PR", "Ready", "never merge"],
  ["stamp it, ready PR", "Ready", "never merge"],
  ["stamp it, ship it", "Merge", "Bot"],
  ["stamp it", "Merge only if the mode merges, otherwise Ready", "Bot"],
])("%s has one stop and one approval rule", (words, stop, approval) => {
  const matches = rows.filter(row => row[1]?.includes(`"${words}"`));
  expect(matches).toHaveLength(1);
  expect(matches[0]![2]!.startsWith(stop)).toBe(true);
  expect(matches[0]![3]).toContain(approval);
});

test("without a bot the other words still govern and a person approves a merge", () => {
  expect(stops.replace(/\s+/g, " ")).toMatch(/no approval bot.*remove only "stamp it".*merge without a bot needs a person/i);
});
