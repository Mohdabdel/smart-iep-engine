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

type G = ModelOutput["goal_review"]["goals"][number];
const cfg = (t: ReviewConfig["review_type"], extra: Partial<ReviewConfig["sources"]> = {}) => {
  const c = { ...defaultReviewConfig(), review_type: t };
  c.sources = { ...c.sources, ...extra };
  return c;
};
const goalItems = (t: ReviewConfig["review_type"]) =>
  (
    buildScopedJsonSchema(t).properties!["goal_review"] as {
      properties: { goals: { items: { properties: Record<string, unknown>; required: string[] } } };
    }
  ).properties.goals.items;
const g = (n: string, verdict: G["verdict"], more: Partial<G> = {}): G => ({
  goal_number: n,
  domain: "التواصل الوظيفي",
  goal_text: `هدف ${n}`,
  verdict,
  issue: "",
  ...more,
});
const build = (goals: G[], c: ReviewConfig) =>
  applyReviewerParity(
    toReport({ ...emptyModelOutput(), goal_review: { goals, recurring_patterns: [] } }, c),
    c,
  ).report;
const EXTRA = ["finding_type", "rule_codes", "clarifying_question"];

describe("supervisory_tiered — rule violations and clarifications", () => {
  it("keeps the existing supervisory logic: same keys and pillars", () => {
    expect(keysForReviewType("supervisory_tiered")).toEqual(keysForReviewType("supervisory"));
    expect(pillarsForReviewType("supervisory_tiered")).toEqual([]);
    expect(isSupervisoryReview("supervisory_tiered")).toBe(true);
  });

  it("requests the finding fields only in the experimental type", () => {
    for (const k of EXTRA) expect(goalItems("supervisory_tiered").required).toContain(k);
    for (const t of ["supervisory", "full", "goals", "quality"] as const)
      for (const k of EXTRA) expect(goalItems(t).properties).not.toHaveProperty(k);
  });

  it("only violations need revision; clarification and notes stay sound", () => {
    const r = build(
      [
        g("1", "يحتاج تعديل", { finding_type: "مخالفة قاعدة", rule_codes: ["P2-4"] }),
        g("2", "يحتاج تعديل", {
          finding_type: "استيضاح",
          rule_codes: ["P2-11"],
          clarifying_question: "90% من الأكواب أم من المحاولات؟",
        }),
        g("3", "سليم", { finding_type: "ملاحظة تقديرية", rule_codes: ["P2-10"] }),
        g("4", "سليم", { finding_type: "مطابق" }),
        g("5", "يحتاج تعديل"),
      ],
      cfg("supervisory_tiered"),
    );
    const c = goalReviewCounts(r);
    expect([c.ruleViolations, c.clarifications, c.notes, c.needs, c.sound]).toEqual([
      2, 1, 1, 2, 3,
    ]);
    const table = buildReportBlocks(r).find((b) => b.id === "goal_review")?.table;
    if (table) expect(table.head).toContain("سؤال الاستيضاح / الملاحظة");
  });

  it("a clarification without a question becomes a rule violation", () => {
    const r = build(
      [g("1", "سليم", { finding_type: "استيضاح", clarifying_question: "" })],
      cfg("supervisory_tiered"),
    );
    expect(r.goal_review.goals[0]!.finding_type).toBe("مخالفة قاعدة");
  });

  it("document-based violation needs its document; PLAAFP contradiction (P1-8) does not", () => {
    const noDocs = build(
      [
        g("1", "يحتاج تعديل", { finding_type: "مخالفة مبنية على مستند", rule_codes: ["P1-10"] }),
        g("2", "يحتاج تعديل", { finding_type: "مخالفة مبنية على مستند", rule_codes: ["P1-8"] }),
      ],
      cfg("supervisory_tiered"),
    );
    expect(noDocs.goal_review.goals.map((x) => x.finding_type)).toEqual([
      "ملاحظة تقديرية",
      "مخالفة مبنية على مستند",
    ]);
    const withAssessment = build(
      [g("1", "يحتاج تعديل", { finding_type: "مخالفة مبنية على مستند", rule_codes: ["P1-10"] })],
      cfg("supervisory_tiered", { formal_assessment: "attached" }),
    );
    expect(withAssessment.goal_review.goals[0]!.finding_type).toBe("مخالفة مبنية على مستند");
  });

  it("does not change counts or wording of the current supervisory review", () => {
    const c = goalReviewCounts(build([g("1", "يحتاج تعديل"), g("2", "سليم")], cfg("supervisory")));
    expect(c.tiered).toBe(false);
    expect(c.statement).toBe("رُصدت 1 أهداف تحتاج تعديلًا في الصياغة.");
  });

  it("a timeframe-only violation (P2-5) becomes a clarification with a question", () => {
    const r = build(
      [
        g("1", "يحتاج تعديل", { finding_type: "مخالفة قاعدة", rule_codes: ["P2-5"] }),
        g("2", "يحتاج تعديل", { finding_type: "مخالفة قاعدة", rule_codes: ["P2-4", "P2-5"] }),
      ],
      cfg("supervisory_tiered"),
    );
    expect(r.goal_review.goals.map((x) => x.finding_type)).toEqual(["استيضاح", "مخالفة قاعدة"]);
    expect(r.goal_review.goals[0]!.clarifying_question).not.toBe("");
  });

  it("reviewer notes are counted and shown even when the goal also has a violation", () => {
    const r = build(
      [
        g("1", "يحتاج تعديل", {
          finding_type: "مخالفة قاعدة",
          rule_codes: ["P2-4"],
          reviewer_note: "المجال غير مناسب",
        }),
        g("2", "سليم", { finding_type: "مطابق" }),
      ],
      cfg("supervisory_tiered"),
    );
    expect(goalReviewCounts(r).notes).toBe(1);
    const b = buildReportBlocks(r).find((x) => x.id === "goal_review")!;
    expect(b.lines.join(" ")).toContain("1: المجال غير مناسب");
  });
});
