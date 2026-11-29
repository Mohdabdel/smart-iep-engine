import { describe, expect, it } from "vitest";

import {
  defaultReviewConfig,
  isSupervisoryReview,
  pillarsForReviewType,
  type ReviewConfig,
} from "@/lib/criteria-registry";
import {
  buildScopedJsonSchema,
  emptyModelOutput,
  keysForReviewType,
  toReport,
  type ModelOutput,
} from "@/lib/iep-schema";
import { applyReviewerParity, goalReviewCounts } from "@/lib/iep-parity";
import { buildReportBlocks } from "@/lib/export-report";

const cfg = (t: ReviewConfig["review_type"]) => ({ ...defaultReviewConfig(), review_type: t });
const goalItems = (t: ReviewConfig["review_type"]) =>
  (
    buildScopedJsonSchema(t).properties!["goal_review"] as {
      properties: { goals: { items: { properties: Record<string, unknown>; required: string[] } } };
    }
  ).properties.goals.items;
type G = ModelOutput["goal_review"]["goals"][number];
const g = (n: string, verdict: G["verdict"], change_tier?: G["change_tier"]): G => ({
  goal_number: n,
  domain: "التواصل الوظيفي",
  goal_text: `هدف ${n}`,
  verdict,
  issue: "",
  ...(change_tier !== undefined ? { change_tier } : {}),
});
const build = (goals: G[], t: ReviewConfig["review_type"]) =>
  applyReviewerParity(
    toReport({ ...emptyModelOutput(), goal_review: { goals, recurring_patterns: [] } }, cfg(t)),
    cfg(t),
  ).report;

describe("supervisory_tiered — experimental review type", () => {
  it("keeps the existing supervisory logic: same keys and pillars", () => {
    expect(keysForReviewType("supervisory_tiered")).toEqual(keysForReviewType("supervisory"));
    expect(pillarsForReviewType("supervisory_tiered")).toEqual([]);
    expect(isSupervisoryReview("supervisory_tiered")).toBe(true);
  });

  it("requests change_tier only in the tiered type; other schemas are unchanged", () => {
    expect(goalItems("supervisory_tiered").required).toContain("change_tier");
    for (const t of ["supervisory", "full", "goals", "quality"] as const) {
      expect(goalItems(t).properties).not.toHaveProperty("change_tier");
      expect(goalItems(t).required).not.toContain("change_tier");
    }
  });

  it("counts substantive vs wording deterministically; missing tier counts as substantive", () => {
    const r = build(
      [
        g("1", "سليم", ""),
        g("2", "يحتاج تعديل", "صياغي"),
        g("3", "يحتاج تعديل", "جوهري"),
        g("4", "يحتاج تعديل"),
      ],
      "supervisory_tiered",
    );
    const c = goalReviewCounts(r);
    expect([c.needs, c.substantive, c.wording]).toEqual([3, 2, 1]);
    expect(c.statement).toContain("2 تعديل جوهري");
    const table = buildReportBlocks(r).find((b) => b.id === "goal_review")?.table;
    if (table) expect(table.head).toContain("درجة التعديل");
  });

  it("does not change counts or wording of the current supervisory review", () => {
    const r = build([g("1", "يحتاج تعديل"), g("2", "سليم")], "supervisory");
    const c = goalReviewCounts(r);
    expect(c.tiered).toBe(false);
    expect(c.statement).toBe("رُصدت 1 أهداف تحتاج تعديلًا في الصياغة.");
  });
});
