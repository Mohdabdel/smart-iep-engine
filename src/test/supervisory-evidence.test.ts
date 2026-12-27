import { describe, expect, it } from "vitest";

import {
  ALL_CRITERIA,
  defaultReviewConfig,
  isSupervisoryReview,
  type ReviewConfig,
} from "@/lib/criteria-registry";
import { CRITERIA_EVIDENCE } from "@/lib/criteria-evidence";
import {
  buildScopedJsonSchema,
  emptyModelOutput,
  keysForReviewType,
  toReport,
  type ModelOutput,
} from "@/lib/iep-schema";
import { buildUserPrompt } from "@/lib/iep-audit.server";
import { applyReviewerParity, goalReviewCounts } from "@/lib/iep-parity";
import {
  DEFAULT_REPORT_SECTIONS,
  buildReportBlocks,
  evidenceRows,
  reportSectionOptionsFor,
  selectJson,
} from "@/lib/export-report";

type G = ModelOutput["goal_review"]["goals"][number];
const cfg = (
  t: ReviewConfig["review_type"],
  extra: Partial<ReviewConfig["sources"]> = {},
): ReviewConfig => {
  const c = { ...defaultReviewConfig(), review_type: t };
  return { ...c, sources: { ...c.sources, ...extra } };
};
const goal = (n: string, more: Partial<G>): G => ({
  goal_number: n,
  domain: "التواصل الوظيفي",
  goal_text: `هدف ${n}`,
  verdict: "سليم",
  issue: "",
  ...more,
});
const goals: G[] = [
  goal("1", { finding_type: "مخالفة قاعدة", verdict: "يحتاج تعديل", rule_codes: ["P2-3"] }),
  goal("2", {
    finding_type: "مخالفة قاعدة",
    verdict: "يحتاج تعديل",
    rule_codes: ["P2-3", "P2-12"],
  }),
  goal("3", { finding_type: "ملاحظة تقديرية", rule_codes: ["P2-6"], reviewer_note: "ملاءمة" }),
  goal("4", { finding_type: "مطابق", rule_codes: ["P2-4"] }),
  goal("5", { finding_type: "مخالفة قاعدة", verdict: "يحتاج تعديل", rule_codes: ["X-9"] }),
];
const build = (c: ReviewConfig) =>
  applyReviewerParity(
    toReport({ ...emptyModelOutput(), goal_review: { goals, recurring_patterns: [] } }, c),
    c,
  ).report;
const block = (c: ReviewConfig) =>
  buildReportBlocks(build(c)).find((b) => b.id === "evidence_basis");

describe("supervisory_evidence — approved references beside the rules", () => {
  it("runs exactly the experimental logic: same keys, schema and goal results", () => {
    expect(isSupervisoryReview("supervisory_evidence")).toBe(true);
    expect(keysForReviewType("supervisory_evidence")).toEqual(
      keysForReviewType("supervisory_tiered"),
    );
    expect(buildScopedJsonSchema("supervisory_evidence")).toEqual(
      buildScopedJsonSchema("supervisory_tiered"),
    );
    const a = build(cfg("supervisory_evidence"));
    const b = build(cfg("supervisory_tiered"));
    expect(a.goal_review).toEqual(b.goal_review);
    expect(a.review_decision).toEqual(b.review_decision);
    expect(goalReviewCounts(a)).toEqual(goalReviewCounts(b));
  });

  it("sends the model exactly the experimental prompt: no evidence text leaves the report layer", () => {
    const docs = [{ source: "current_plan", name: "plan.txt", text: "خطة تجريبية" }];
    expect(buildUserPrompt(cfg("supervisory_evidence"), docs)).toBe(
      buildUserPrompt(cfg("supervisory_tiered"), docs),
    );
  });

  it("adds one section and leaves every other block identical", () => {
    const a = buildReportBlocks(build(cfg("supervisory_evidence")));
    const b = buildReportBlocks(build(cfg("supervisory_tiered")));
    expect(a.filter((x) => x.id !== "evidence_basis")).toEqual(b);
  });

  it("lists a reference only for rules raised by findings, in registry order", () => {
    const rows = evidenceRows(build(cfg("supervisory_evidence")));
    expect(rows.map((r) => r.code)).toEqual(["P2-3", "P2-6", "P2-12"]);
    expect(rows[0]!.goals).toEqual(["1", "2"]);
    expect(rows[0]!.citation).toContain("ص 28");
  });

  it("states a missing reference openly instead of inventing one", () => {
    const row = block(cfg("supervisory_evidence"))!.table!.rows.find((r) =>
      r[0]!.startsWith("P2-6"),
    )!;
    expect(row[2]).toContain("لا مرجع معتمد بعد");
    expect(row[3]).toBe("—");
  });

  it("keeps the baseline a recommendation, only when no assessment is attached", () => {
    expect(block(cfg("supervisory_evidence"))!.lines.join(" ")).toContain("وليست مخالفة");
    expect(
      block(cfg("supervisory_evidence", { formal_assessment: "attached" }))!.lines.join(" "),
    ).not.toContain("وليست مخالفة");
  });

  it("never appears in the other review types or their options", () => {
    for (const t of ["full", "supervisory", "supervisory_tiered", "goals"] as const) {
      expect(block(cfg(t))).toBeUndefined();
      expect(reportSectionOptionsFor(t).some((o) => o.id === "evidence_basis")).toBe(false);
      expect(selectJson(build(cfg(t)), DEFAULT_REPORT_SECTIONS)).not.toHaveProperty(
        "evidence_basis",
      );
    }
    expect(
      reportSectionOptionsFor("supervisory_evidence").some((o) => o.id === "evidence_basis"),
    ).toBe(true);
    expect(selectJson(build(cfg("supervisory_evidence")), DEFAULT_REPORT_SECTIONS)).toHaveProperty(
      "evidence_basis",
    );
  });

  it("maps only registered criteria, and every support has a source and page", () => {
    const ids = new Set(ALL_CRITERIA.map((c) => c.id));
    for (const [id, e] of Object.entries(CRITERIA_EVIDENCE)) {
      expect(ids.has(id)).toBe(true);
      expect(e.refs.length > 0).toBe(e.strength !== "gap");
      expect(e.support.length > 0).toBe(e.strength !== "gap");
      for (const r of e.refs)
        expect(r.page > 0 && r.sha.length === 16 && r.source.length > 0).toBe(true);
    }
  });
});
