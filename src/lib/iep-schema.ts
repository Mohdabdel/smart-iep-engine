import { JOURNEY_CATEGORIES } from "./goal-journey";
import { z } from "zod/v4";

import { isTieredReview, type ReviewConfig, type ReviewType } from "./criteria-registry";

/** المجالات الستة المعتمدة في الخطة التربوية الفردية */
export const IEP_DOMAINS = [
  "المهارات المهنية",
  "السلوكيات المهنية",
  "الأداء الوظيفي المستقل",
  "مهارات الترفيه",
  "التواصل الوظيفي",
  "السلوك البينشخصي",
] as const;

export const REVISION_CATEGORIES = [
  "تحسين جودة الهدف",
  "تعديل صياغة غير ملائمة",
  "تحسين لغة واتساق",
  "تعديل بنيوي / ترابطي",
] as const;

/** كلمات تُحذف عادة — إلا إذا كان مستوى الاستقلال/المساعدة متغيراً مقصوداً في القياس */
export const IMPLIED_WORDS = ["باستقلالية", "بمفرده", "دون مساعدة", "بدون مساعدة"] as const;

export const FINDING_STATUSES = [
  "مستوفى",
  "مستوفى جزئياً",
  "غير مستوفى",
  "غير قابل للتحقق من الوثيقة المقدمة",
  "لا ينطبق",
] as const;
export const SEVERITIES = ["حرج", "مهم", "تحسين جودة"] as const;
export const REVIEW_DECISIONS = [
  "جاهزة للاعتماد",
  "جاهزة بعد تعديلات محدودة",
  "تحتاج إعادة مراجعة بعد التصحيح",
  "لا يمكن استكمال الحكم لعدم كفاية المعلومات",
] as const;
export const EVIDENCE_ORIGINS = ["document", "external_reviewer_attestation", "unavailable"] as const;
export const REVIEWER_STATUSES = ["pending", "accepted", "rejected", "edited"] as const;
export const REVIEWER_STATUS_LABELS: Record<(typeof REVIEWER_STATUSES)[number], string> = {
  pending: "بانتظار المراجع",
  accepted: "مقبول",
  rejected: "مرفوض",
  edited: "معدّل",
};
export const COVERAGE_STATUSES = ["مغطى", "مغطى جزئياً", "غير مغطى"] as const;
export const PLAN_JUDGMENTS = ["قوي", "مقبول", "ضعيف", "غير قابل للتحقق"] as const;
export const TRANSITION_JUDGMENTS = ["كافية مبدئياً", "موجودة جزئياً", "محدودة", "غير قابلة للتحقق"] as const;
export const TRANSITION_CONCEPTS = [
  "الاستقلال والحياة اليومية",
  "الاستعداد للعمل والسلوك المهني",
  "التواصل الوظيفي",
  "المهارات الشخصية والاجتماعية",
  "تقرير المصير والاختيار والمبادرة",
  "إدارة الوقت والروتين",
  "التعامل مع المال والشراء",
  "المشاركة المجتمعية",
  "التنقل",
  "الترفيه ووقت الفراغ",
  "العلاقات والتفاعل الاجتماعي",
  "استخدام الخدمات والموارد المجتمعية",
  "الاستعداد لأدوار ما بعد التخرج",
] as const;
export const CRITICAL_GATES = [
  "بيانات طالب مختلطة أو اسم طالب آخر",
  "مستوى أداء غير كاف للحكم",
  "غياب Baseline ضروري للحكم على الواقعية",
  "احتياج رئيسي معلن بلا هدف",
  "هدف غير قابل للقياس",
  "معيار قياس غير صالح",
  "إعادة تدريب مهارة متقنة بلا تقدم جديد واضح",
  "عدم ملاءمة عمرية جوهرية",
  "انقطاع واضح في تقييم ← احتياج ← هدف",
] as const;
export const GOAL_VERDICTS = ["سليم", "يحتاج تعديل", "تعذر الحكم"] as const;
/** نوع نتيجة الهدف في المراجعة التجريبية فقط (الأشد يُختار عند التعدد): مخالفة قاعدة > مخالفة مبنية على مستند > استيضاح > ملاحظة تقديرية > مطابق */
export const GOAL_FINDING_TYPES = ["مخالفة قاعدة", "مخالفة مبنية على مستند", "استيضاح", "ملاحظة تقديرية", "مطابق"] as const;
export const PLAAFP_JUDGMENTS = ["كافٍ للمراجعة", "يحتاج تحسيناً محدوداً", "يحتاج تحسيناً جوهرياً", "غير قابل للتحقق"] as const;
export const TRANSITION_COVERAGE_STATUSES = ["مغطى", "مغطى جزئياً", "غير مغطى", "لا ينطبق", "غير قابل للتحقق"] as const;
export const INVESTMENT_QUALITY = ["جيد", "مقبول", "محدود"] as const;

export const MEASUREMENT_TYPES = [
  "discrete task",
  "chained task",
  "duration",
  "communication",
  "initiation",
  "transition",
  "production",
] as const;

const str = z.string();

export const findingZ = z.object({
  criterion_id: str,
  status: z.enum(FINDING_STATUSES),
  severity: z.enum(SEVERITIES),
  evidence_text: str,
  source_document: str,
  page_or_section: str,
  reasoning_summary: str,
  recommended_action: str,
  evidence_origin: z.enum(EVIDENCE_ORIGINS),
});

const gateZ = z.object({ gate: z.enum(CRITICAL_GATES), description: str, evidence_text: str });

const needZ = z.object({
  domain: z.enum(IEP_DOMAINS),
  need: str,
  matched_goal: str,
  coverage_status: z.enum(COVERAGE_STATUSES),
  note: str,
  /** هدف مقترح فقط عند كفاية البيانات، وإلا «متطلب تصحيح / بيانات إضافية مطلوبة» */
  suggested_goal: str,
});

const wholePlanZ = z.object({
  within_domain_coherence: str,
  cross_domain_integration: str,
  sequential_logic: str,
  scattered_goals: str,
  functional_clusters: z.array(z.object({ role: str, goals: z.array(str) })),
  governing_question_answer: str,
  judgment: z.enum(PLAN_JUDGMENTS),
});

const routinesZ = z.object({
  comment: str,
  opportunities: z.array(z.object({ routine: str, opportunity: str, evidence_text: str })),
});

const transitionZ = z.object({
  answer: str,
  judgment: z.enum(TRANSITION_JUDGMENTS),
  integrated_pathways: z.array(str),
  goals: z.array(z.object({ domain: z.enum(IEP_DOMAINS), goal: str, concept: z.enum(TRANSITION_CONCEPTS), note: str })),
});

const verticalZ = z.object({
  available: z.boolean(),
  comment: str,
  items: z.array(z.object({ previous_goal: str, progress: str, current_goal: str, next_step: str, note: str })),
});

const goalReviewZ = z.object({
  goals: z.array(z.object({ goal_number: str, domain: str, goal_text: str, verdict: z.enum(GOAL_VERDICTS), issue: str, finding_type: z.enum(GOAL_FINDING_TYPES).optional(), rule_codes: z.array(str).optional(), clarifying_question: str.optional(), reviewer_note: str.optional() })),
  recurring_patterns: z.array(str),
});

const plaafpAssessmentZ = z.object({
  judgment: z.enum(PLAAFP_JUDGMENTS),
  strengths_present: z.array(str),
  needs_improvement: z.array(str),
  improvement_opportunities: z.array(str),
  describes_current_performance: str,
  gap_visible: str,
  baseline_present: str,
  strengths_needs_distinct: str,
  sufficient_for_next_step: str,
  mastered_retargeted: str,
  /** false عند تعذر فصل نقاط القوة عن الاحتياجات (مثل فشل استخراج جدول من PDF) */
  separation_extracted: z.boolean(),
  constrained_judgments: z.array(str),
});

const functionalContextsZ = z.object({
  invested: z.array(z.object({ context: str, goals: z.array(str), how: str, quality: z.enum(INVESTMENT_QUALITY), evidence_text: str })),
  potential: z.array(z.object({ bank_id: str, context: str, rationale: str, integrable_goals: z.array(str) })),
});

const transitionCoverageZ = z.array(
  z.object({ concept: z.enum(TRANSITION_CONCEPTS), status: z.enum(TRANSITION_COVERAGE_STATUSES), supporting_goals: z.array(str), note: str, improvement: str }),
);

export const revisionZ = z.object({
  domain: z.enum(IEP_DOMAINS),
  goal_number: str,
  original_goal: str,
  defect_type: str,
  criterion_affected: str,
  rationale: str,
  revised_goal: str,
  technical_rule: str,
  priority: z.enum(SEVERITIES),
  note: str,
  revision_category: z.enum(REVISION_CATEGORIES),
  measurement_type: z.enum(MEASUREMENT_TYPES),
  /** true عندما يكون مستوى الاستقلال/المساعدة متغيراً مقصوداً في القياس فلا تُحذف ألفاظه */
  keep_assistance_wording: z.boolean(),
});

/** M-6: الحصر المرقّم للأهداف والاحتياجات — يُنفَّذ أولاً وتستند إليه بقية الأجزاء */
const planInventoryZ = z.object({
  goals: z.array(z.object({ ref: str, goal_number: str, domain: str, text: str })),
  needs: z.array(z.object({ ref: str, need: str })),
});

/** بروفايل TTAP كما ورد في تقرير التقييم — أرقام فقط، والأنماط تُحسب في الكود */
const numOrNull = z.number().nullable();
const ttapProfileZ = z.object({
  detected: z.boolean(),
  areas: z.array(
    z.object({ area: str, do_pass: numOrNull, do_emerge: numOrNull, home_pass: numOrNull, home_emerge: numOrNull, school_pass: numOrNull, school_emerge: numOrNull }),
  ),
});
export const ALIGNMENT_STATUSES = ["معالج", "معالج جزئياً", "غير معالج", "غير قابل للتحقق"] as const;
const assessmentAlignmentZ = z.array(
  z.object({ ref: str, plaafp_reflection: str, goal_refs: z.array(str), status: z.enum(ALIGNMENT_STATUSES), note: str, suggested_chain: str }),
);

/** رحلة الأهداف من الخطة السابقة (تصنيف داخلي + توصية لكل هدف) */
const goalJourneyZ = z.object({
  previous_promise: str,
  promise_in_life: str,
  items: z.array(
    z.object({
      ref: str,
      previous_goal: str,
      progress_in_plaafp: str,
      assessment_evidence: str,
      current_refs: z.array(str),
      category: z.enum(JOURNEY_CATEGORIES),
      isolated_mastery: z.boolean(),
      recommendation: str,
    }),
  ),
});

/** مخرجات النموذج — كل المفاتيح (يُقلَّص حسب نوع المراجعة) */
export const modelOutputZ = z.object({
  student_info: z.object({
    student_name: str,
    age: z.number().nullable(),
    disability_type: str,
    school_center: str,
  }),
  executive_summary: str,
  review_decision: z.enum(REVIEW_DECISIONS),
  critical_gates: z.array(gateZ),
  criteria_results: z.array(findingZ),
  plaafp_review: str,
  smart_review: str,
  needs_coverage: z.array(needZ),
  whole_plan: wholePlanZ,
  daily_routines: routinesZ,
  personal_social: str,
  transition_minimum: transitionZ,
  vertical_alignment: verticalZ,
  revisions: z.array(revisionZ),
  recommendations: z.array(str),
  goal_review: goalReviewZ,
  plaafp_assessment: plaafpAssessmentZ,
  functional_contexts: functionalContextsZ,
  transition_coverage: transitionCoverageZ,
  top_priorities: z.array(str),
  plan_inventory: planInventoryZ,
  ttap_profile: ttapProfileZ,
  assessment_alignment: assessmentAlignmentZ,
  initial_vision: str,
  goal_journey: goalJourneyZ,
});
export type ModelOutput = z.infer<typeof modelOutputZ>;
export type ModelKey = keyof ModelOutput;

type WithReviewer<T> = T & { reviewer_status: (typeof REVIEWER_STATUSES)[number] };
export type Finding = WithReviewer<z.infer<typeof findingZ>>;
export type Revision = WithReviewer<z.infer<typeof revisionZ>>;

/** التقرير الكامل كما يُعرض ويُحرر ويُصدّر */
export type IepAuditReport = Omit<ModelOutput, "criteria_results" | "revisions"> & {
  schema_version: 4;
  review_config: ReviewConfig;
  criteria_results: Finding[];
  revisions: Revision[];
  manual_notes: string[];
};

const ALWAYS: ModelKey[] = ["plan_inventory", "ttap_profile", "assessment_alignment", "initial_vision", "goal_journey", "student_info", "executive_summary", "review_decision", "critical_gates", "recommendations"];
/** الطبقات الإشرافية الإلزامية: مراجعة الأهداف، الاحتياج←الهدف، الرؤية الكلية، الانتقال */
const SUPERVISORY: ModelKey[] = ["goal_review", "plaafp_assessment", "functional_contexts", "transition_coverage", "top_priorities", "needs_coverage", "whole_plan", "daily_routines", "personal_social", "transition_minimum", "revisions"];

/** المفاتيح المطلوبة من المحرك حسب نوع المراجعة — تقليص المخرجات يقلل زمن المراجعة */
export function keysForReviewType(t: ReviewType): ModelKey[] {
  switch (t) {
    case "quality":
      return [...ALWAYS, "criteria_results", "plaafp_review", "smart_review", "goal_review", "plaafp_assessment"];
    case "supervisory":
    case "supervisory_tiered":
    case "supervisory_evidence":
      return [...ALWAYS, ...SUPERVISORY];
    case "goals":
      return [...ALWAYS, "criteria_results", "smart_review", "needs_coverage", "revisions", "goal_review", "top_priorities"];
    case "plaafp":
      return [...ALWAYS, "criteria_results", "plaafp_review", "needs_coverage", "plaafp_assessment", "top_priorities"];
    case "compare_previous":
      return [...ALWAYS, "criteria_results", "plaafp_review", "smart_review", ...SUPERVISORY, "vertical_alignment"];
    default:
      return [...ALWAYS, "criteria_results", "plaafp_review", "smart_review", ...SUPERVISORY, "vertical_alignment"];
  }
}

/** تحويل إلى JSON Schema صارم: كل الحقول مطلوبة وadditionalProperties=false */
function strictify(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(strictify);
  if (!node || typeof node !== "object") return node;
  const o = { ...(node as Record<string, unknown>) };
  delete o["$schema"];
  for (const k of Object.keys(o)) o[k] = strictify(o[k]);
  if (o["type"] === "object" && o["properties"]) {
    o["additionalProperties"] = false;
    o["required"] = Object.keys(o["properties"] as object);
  }
  return o;
}

/**
 * تقسيم المراجعة إلى مراحل، وكل مرحلة أجزاء متوازية (كل جزء طلب مستقل أقصر من سقف زمن الطلب):
 *  0 — الحصر المرقّم (M-6)
 *  1 — الأجزاء التحليلية، وكلها تستند إلى الحصر
 *  2 — التركيب (M-7): القرار والموجز والبوابات والأولويات تُبنى بعد نتائج الأجزاء وتحيل إليها
 */
const PART_STAGES: ModelKey[][][] = [
  [["student_info", "plan_inventory", "ttap_profile"], ["initial_vision"]],
  [
    ["criteria_results"],
    ["plaafp_review", "smart_review", "recommendations"],
    ["needs_coverage", "plaafp_assessment"],
    ["whole_plan", "assessment_alignment"],
    ["daily_routines", "personal_social", "vertical_alignment"],
    ["goal_journey"],
    ["transition_minimum", "transition_coverage"],
    ["functional_contexts"],
    ["goal_review"],
    ["revisions"],
  ],
  [["executive_summary", "review_decision", "critical_gates", "top_priorities"]],
];
export function partStage(keys: ModelKey[]): number {
  const i = PART_STAGES.findIndex((st) => st.some((b) => b.some((k) => keys.includes(k))));
  return i < 0 ? 1 : i;
}
export function partsForReviewType(t: ReviewType): ModelKey[][] {
  const wanted = new Set(keysForReviewType(t));
  return PART_STAGES.flat().map((b) => b.filter((k) => wanted.has(k))).filter((b) => b.length > 0);
}

export function buildScopedJsonSchema(t: ReviewType, only?: ModelKey[]): import("json-schema").JSONSchema7 {
  const keys = new Set(only ?? keysForReviewType(t));
  const shape = Object.fromEntries(Object.entries(modelOutputZ.shape).filter(([k]) => keys.has(k as ModelKey)));
  const schema = strictify(z.toJSONSchema(z.object(shape), { target: "draft-7" })) as import("json-schema").JSONSchema7;
  // حقل درجة التعديل لا يُطلب إلا في النسخة التجريبية؛ بقية الأنواع تبقى بمخططها الحالي دون تغيير
  if (!isTieredReview(t)) {
    const item = (schema.properties?.["goal_review"] as { properties?: Record<string, { items?: { properties?: Record<string, unknown>; required?: string[] } }> } | undefined)?.properties?.["goals"]?.items;
    if (item?.properties) {
      const extra = ["finding_type", "rule_codes", "clarifying_question", "reviewer_note"];
      for (const k of extra) delete item.properties[k];
      item.required = (item.required ?? []).filter((k) => !extra.includes(k));
    }
  }
  return schema;
}

export function emptyModelOutput(): ModelOutput {
  return {
    student_info: { student_name: "", age: null, disability_type: "", school_center: "" },
    executive_summary: "",
    review_decision: "لا يمكن استكمال الحكم لعدم كفاية المعلومات",
    critical_gates: [],
    criteria_results: [],
    plaafp_review: "",
    smart_review: "",
    needs_coverage: [],
    whole_plan: {
      within_domain_coherence: "",
      cross_domain_integration: "",
      sequential_logic: "",
      scattered_goals: "",
      functional_clusters: [],
      governing_question_answer: "",
      judgment: "غير قابل للتحقق",
    },
    daily_routines: { comment: "", opportunities: [] },
    personal_social: "",
    transition_minimum: { answer: "", judgment: "غير قابلة للتحقق", integrated_pathways: [], goals: [] },
    vertical_alignment: { available: false, comment: "", items: [] },
    revisions: [],
    recommendations: [],
    goal_review: { goals: [], recurring_patterns: [] },
    plaafp_assessment: {
      judgment: "غير قابل للتحقق",
      strengths_present: [],
      needs_improvement: [],
      improvement_opportunities: [],
      describes_current_performance: "",
      gap_visible: "",
      baseline_present: "",
      strengths_needs_distinct: "",
      sufficient_for_next_step: "",
      mastered_retargeted: "",
      separation_extracted: true,
      constrained_judgments: [],
    },
    functional_contexts: { invested: [], potential: [] },
    transition_coverage: [],
    top_priorities: [],
    plan_inventory: { goals: [], needs: [] },
    ttap_profile: { detected: false, areas: [] },
    assessment_alignment: [],
    initial_vision: "",
    goal_journey: { previous_promise: "", promise_in_life: "", items: [] },
  };
}

/** أي من المفاتيح نُفِّذت فعلاً في هذا التقرير (لتمييز «لم يُنفذ» عن «فارغ») */
export function reviewedKeys(report: { review_config: ReviewConfig }) {
  return new Set<ModelKey>(keysForReviewType(report.review_config.review_type));
}

/** توافق رجعي: يكمل تقريراً محفوظاً قديماً بالحقول الجديدة */
export function normalizeReport(r: IepAuditReport): IepAuditReport {
  const e = emptyModelOutput();
  return {
    ...e,
    ...r,
    plaafp_assessment: { ...e.plaafp_assessment, ...(r.plaafp_assessment ?? {}) },
    goal_review: r.goal_review ?? e.goal_review,
    functional_contexts: r.functional_contexts ?? e.functional_contexts,
    transition_coverage: r.transition_coverage ?? e.transition_coverage,
    top_priorities: r.top_priorities ?? [],
    plan_inventory: r.plan_inventory ?? e.plan_inventory,
    ttap_profile: r.ttap_profile ?? e.ttap_profile,
    assessment_alignment: r.assessment_alignment ?? [],
    initial_vision: r.initial_vision ?? "",
    goal_journey: r.goal_journey ?? e.goal_journey,
    manual_notes: r.manual_notes ?? [],
  };
}

/** يكمل الأجزاء غير المطلوبة بقيم فارغة ليبقى شكل التقرير موحداً */
export function toReport(partial: Partial<ModelOutput>, config: ReviewConfig): IepAuditReport {
  const full = { ...emptyModelOutput(), ...partial };
  const parsed = modelOutputZ.parse(full);
  return {
    ...parsed,
    schema_version: 4,
    review_config: config,
    criteria_results: parsed.criteria_results.map((f) => ({ ...f, reviewer_status: "pending" as const })),
    revisions: parsed.revisions.map((r) => ({ ...r, reviewer_status: "pending" as const })),
    manual_notes: [],
  };
}
