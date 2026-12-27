/**
 * السند المعرفي لمعايير المراجعة — خريطة ثابتة اعتمدها مالك المنصة في 2026-12-27.
 * مولّدة من مقاطع معتمدة في قاعدة معرفة HIMAM: خلاصة عربية ومرجع وصفحة، دون نقل النص الأصلي.
 * مرجع إرشادي يُعرض بجانب النتيجة ولا يغيّر الحكم، ولا يُرسل للنموذج، ولا يتصل بأي خدمة خارجية.
 * passage_id وsha يربطان كل مرجع بنسخة المقطع المعتمدة.
 */
export type EvidenceStrength = "direct" | "partial" | "gap";
export type EvidenceRef = {
  passage_id: string;
  sha: string;
  source: string;
  publisher: string;
  year: number | null;
  page: number;
};
export type CriterionEvidence = {
  strength: EvidenceStrength;
  support: string;
  note: string;
  refs: EvidenceRef[];
};

export const EVIDENCE_MAP_VERSION = "1.0";

export const CRITERIA_EVIDENCE: Record<string, CriterionEvidence> = {
  "P1-1": {
    strength: "partial",
    support: "يُسأل في مستوى الأداء عن نقاط قوة الطالب في كل مجال.",
    note: "المصدر يطلب نقاط القوة، ولا ينص على أن تكون وظيفية.",
    refs: [
      {
        passage_id: "HKB-S251-045",
        sha: "5345fcac008376e2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 23,
      },
      {
        passage_id: "HKB-S251-041",
        sha: "1b2562332f71d8c2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 21,
      },
    ],
  },
  "P1-2": {
    strength: "direct",
    support:
      "تُذكر أداة القياس وتاريخ تطبيقها ما أمكن، وتُترجم التقارير الفنية إلى عبارات واضحة موجزة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S241-005",
        sha: "aefce612e8214ea5",
        source: "مستوى الأداء الحالي",
        publisher: "PROGRESS Center at AIR",
        year: null,
        page: 2,
      },
      {
        passage_id: "HKB-S251-041",
        sha: "1b2562332f71d8c2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 21,
      },
    ],
  },
  "P1-3": {
    strength: "direct",
    support:
      "يجيب مستوى الأداء عن الاحتياجات الخاصة الناتجة عن الإعاقة، بلغة يفهمها الأهل والمختصون.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-045",
        sha: "5345fcac008376e2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 23,
      },
      {
        passage_id: "HKB-S251-041",
        sha: "1b2562332f71d8c2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 21,
      },
    ],
  },
  "P1-4": {
    strength: "direct",
    support: "يلخص مستوى الأداء معلومات من مصادر متنوعة، مثل المقابلات وعينات العمل.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-041",
        sha: "1b2562332f71d8c2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 21,
      },
      {
        passage_id: "HKB-S252-036",
        sha: "9955483f25c5e18d",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 25,
      },
    ],
  },
  "P1-5": {
    strength: "direct",
    support: "خط الأساس هو نقطة البداية: مصدر بيانات، ومهارة ملاحظة، وظرف، ومعدل أداء حالي.",
    note: "المرجع يطلب خط أساس لكل هدف. في هذا المحرك لا يُعد غيابه مخالفة ما لم يُرفق تقييم.",
    refs: [
      {
        passage_id: "HKB-S252-034",
        sha: "2690a690babc29d0",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 24,
      },
      {
        passage_id: "HKB-S252-037",
        sha: "469c87239fad0bb9",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 25,
      },
    ],
  },
  "P1-6": {
    strength: "direct",
    support:
      "البيانات محددة وموضوعية بحيث يصل زميل آخر إلى النتيجة نفسها، والمصطلحات دقيقة ومشروحة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-037",
        sha: "469c87239fad0bb9",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 25,
      },
      {
        passage_id: "HKB-S235-007",
        sha: "295d69bbbea91e21",
        source: "مقياس جودة الخطة الفردية",
        publisher: "Burchard, M.",
        year: 2019,
        page: 2,
      },
    ],
  },
  "P1-7": {
    strength: "direct",
    support: "تؤخذ مخاوف الأهل وأفكارهم في الاعتبار عند بناء الخطة، ويُكتب ملخص لها.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-012",
        sha: "e70ee5d376611796",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 8,
      },
      {
        passage_id: "HKB-S252-032",
        sha: "5d6a10e73ce725c6",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 23,
      },
    ],
  },
  "P1-8": {
    strength: "direct",
    support: "مستوى الأداء والاحتياجات أساس الأهداف السنوية، ويبدأ الهدف من خط الأساس.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-061",
        sha: "1e81a02ca9311b0b",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 33,
      },
      {
        passage_id: "HKB-S252-041",
        sha: "c05e2e8c529a4e4a",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 27,
      },
    ],
  },
  "P1-9": {
    strength: "partial",
    support: "تُعالج كل الاحتياجات التي أظهرها التقييم، وتُراعى نقاط القوة ونتائج آخر تقييم.",
    note: "لا ينص على المهارات الناشئة ولا على كشف التناقض مع التقييم.",
    refs: [
      {
        passage_id: "HKB-S241-005",
        sha: "aefce612e8214ea5",
        source: "مستوى الأداء الحالي",
        publisher: "PROGRESS Center at AIR",
        year: null,
        page: 2,
      },
      {
        passage_id: "HKB-S251-041",
        sha: "1b2562332f71d8c2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 21,
      },
    ],
  },
  "P1-10": {
    strength: "direct",
    support: "يُبنى خط الأساس من آخر تقييم ومن بيانات المتابعة والملاحظة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-034",
        sha: "2690a690babc29d0",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 24,
      },
    ],
  },
  "P1-12": {
    strength: "direct",
    support:
      "يصف مستوى الأداء ما تغير منذ الخطة السابقة، ويوثق مقدمو الخدمة التقدم في الأهداف السابقة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S241-005",
        sha: "aefce612e8214ea5",
        source: "مستوى الأداء الحالي",
        publisher: "PROGRESS Center at AIR",
        year: null,
        page: 2,
      },
      {
        passage_id: "HKB-S245-007",
        sha: "85eafe739212f656",
        source: "إعداد مستوى الأداء قبل الاجتماع",
        publisher: "",
        year: 2025,
        page: 4,
      },
    ],
  },
  "P1-13": {
    strength: "partial",
    support: "تُراجع الخطة عند غياب التقدم المتوقع، ويُسأل عما نجح وما لم ينجح من الدعم.",
    note: "يلزم بالمراجعة، ولا ينص على كتابة سبب غياب التقدم.",
    refs: [
      {
        passage_id: "HKB-S251-033",
        sha: "177b09324f4f1734",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 16,
      },
      {
        passage_id: "HKB-S251-045",
        sha: "5345fcac008376e2",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 23,
      },
    ],
  },
  "P1-11": {
    strength: "partial",
    support: "يبين الأهل ما يظهر من مهارات في المنزل، وهل تنتقل مهارات المدرسة إلى خارجها.",
    note: "يسند السؤال عن الفروق، ولا يلزم بوصفها داخل مستوى الأداء.",
    refs: [
      {
        passage_id: "HKB-S251-012",
        sha: "e70ee5d376611796",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 8,
      },
      {
        passage_id: "HKB-S252-034",
        sha: "2690a690babc29d0",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 24,
      },
    ],
  },
  "P2-1": {
    strength: "direct",
    support: "السلوك القابل للقياس يُلاحظ أو يُعد. وتعبير مثل «سيتحسن» غير محدد بما يكفي.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-065",
        sha: "078256936099e4be",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 34,
      },
      {
        passage_id: "HKB-S252-046",
        sha: "feb122aa0b950a28",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 30,
      },
    ],
  },
  "P2-2": {
    strength: "direct",
    support: "يحدد الهدف ما سنرى الطالب يؤديه فعلًا.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-043",
        sha: "0daacb1ead1a14ec",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 28,
      },
      {
        passage_id: "HKB-S251-065",
        sha: "078256936099e4be",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 34,
      },
    ],
  },
  "P2-3": {
    strength: "direct",
    support: "يحدد الظرف الموقف والمواد ومقدار الدعم أثناء الأداء.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-043",
        sha: "0daacb1ead1a14ec",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 28,
      },
      {
        passage_id: "HKB-S251-067",
        sha: "6e54bf7a91c88374",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 36,
      },
    ],
  },
  "P2-4": {
    strength: "direct",
    support: "يبين المعيار مستوى الأداء والمدة التي يستمر فيها حتى يُعد الهدف متحققًا.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-066",
        sha: "db69a8b360e9d51c",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 35,
      },
      {
        passage_id: "HKB-S235-011",
        sha: "d1026ef8b792c424",
        source: "مقياس جودة الخطة الفردية",
        publisher: "Burchard, M.",
        year: 2019,
        page: 4,
      },
    ],
  },
  "P2-5": {
    strength: "direct",
    support: "الإطار المعتاد سنة، ويمكن أن يكون أقصر إذا توقعنا تحقق المهارة قبلها.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-043",
        sha: "0daacb1ead1a14ec",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 28,
      },
      {
        passage_id: "HKB-S251-065",
        sha: "078256936099e4be",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 34,
      },
    ],
  },
  "P2-6": {
    strength: "gap",
    support: "",
    note: "لا مرجع معتمد بعد؛ يبقى تقديرًا مهنيًا للمراجع.",
    refs: [],
  },
  "P2-7": {
    strength: "direct",
    support: "يعالج الهدف المهارة التي تمكّن الطالب من المنهج، ولا يعيد كتابة معيار المنهج نفسه.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-064",
        sha: "4f3fd9fb1cd8068c",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 34,
      },
      {
        passage_id: "HKB-S251-007",
        sha: "91897a6caebb8419",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 5,
      },
    ],
  },
  "P2-8": {
    strength: "direct",
    support: "الهدف قابل للتحقق قياسًا بالمستوى الحالي ومعدل التقدم المتوقع.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S251-070",
        sha: "221a530f4d7f3986",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 38,
      },
      {
        passage_id: "HKB-S252-050",
        sha: "452d2c4838433a7d",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 32,
      },
    ],
  },
  "P2-9": {
    strength: "direct",
    support: "يستطيع معلم آخر فهم المعيار والقياس به والوصول إلى النتيجة نفسها.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S235-011",
        sha: "d1026ef8b792c424",
        source: "مقياس جودة الخطة الفردية",
        publisher: "Burchard, M.",
        year: 2019,
        page: 4,
      },
      {
        passage_id: "HKB-S252-037",
        sha: "469c87239fad0bb9",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 25,
      },
    ],
  },
  "P2-10": {
    strength: "direct",
    support: "يُسأل: هل ترتبط الحاجة بمهارات الحياة، وهل تحدث معالجتها فرقًا مهمًا للطالب؟",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-040",
        sha: "b60aa9aecb4c84b1",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 27,
      },
      {
        passage_id: "HKB-S252-053",
        sha: "955a09d2ac006838",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 34,
      },
    ],
  },
  "P2-11": {
    strength: "direct",
    support: "يتضح من يجمع البيانات، وبأي طريقة، وكم مرة، وفي أي سياق.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S255-003",
        sha: "76ca1ea9177d8570",
        source: "قوائم متابعة تقدم أهداف الخطة",
        publisher: "Wisconsin Department of Public Instruction",
        year: 2020,
        page: 2,
      },
      {
        passage_id: "HKB-S240-002",
        sha: "00ee1a38851408f1",
        source: "قياس التقدم نحو الأهداف",
        publisher: "PROGRESS Center at AIR",
        year: null,
        page: 1,
      },
    ],
  },
  "P2-12": {
    strength: "direct",
    support: "يُختار المقياس الأنسب للسلوك: التكرار أو المدة أو زمن الاستجابة أو الشدة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-064",
        sha: "4023f8d4b5e55340",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 38,
      },
      {
        passage_id: "HKB-S251-066",
        sha: "db69a8b360e9d51c",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 35,
      },
    ],
  },
  "P2-14": {
    strength: "partial",
    support: "تُراجع الخطة عند غياب التقدم، ولا تُنقل بيانات العام السابق كما هي.",
    note: "لا يتناول تكرار الهدف نفسه صراحة.",
    refs: [
      {
        passage_id: "HKB-S251-033",
        sha: "177b09324f4f1734",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 16,
      },
      {
        passage_id: "HKB-S245-005",
        sha: "371a5510142e0699",
        source: "إعداد مستوى الأداء قبل الاجتماع",
        publisher: "",
        year: 2025,
        page: 3,
      },
    ],
  },
  "P2-13": {
    strength: "partial",
    support: "تُحدد الاحتياجات الأكثر أهمية من مصادر البيانات، ثم تصبح أهدافًا سنوية.",
    note: "يسند ترتيب الأولويات، ولا يذكر المهارات الناشئة.",
    refs: [
      {
        passage_id: "HKB-S252-036",
        sha: "9955483f25c5e18d",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 25,
      },
      {
        passage_id: "HKB-S252-040",
        sha: "b60aa9aecb4c84b1",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 27,
      },
    ],
  },
  "P3-2": {
    strength: "direct",
    support:
      "يضم الفريق ولي الأمر والمعلم ومختص التربية الخاصة وممثل الجهة ومن يفسر نتائج التقييم.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-007",
        sha: "1d2c98f5205ba142",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 7,
      },
      {
        passage_id: "HKB-S251-014",
        sha: "32e81623210e2f9c",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 8,
      },
    ],
  },
  "P3-3": {
    strength: "direct",
    support: "تُبلَّغ الأسرة مبكرًا بالاجتماع، وتُتاح لها وسائل مشاركة بديلة إن تعذر الحضور.",
    note: "",
    refs: [
      {
        passage_id: "HKB-FED-1028",
        sha: "85949016f9af3d18",
        source: "دليل الانتقال إلى ما بعد المدرسة",
        publisher: "U.S. Department of Education, OSERS",
        year: 2020,
        page: 15,
      },
      {
        passage_id: "HKB-S251-012",
        sha: "e70ee5d376611796",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 8,
      },
    ],
  },
  "P4-1": {
    strength: "direct",
    support: "يبدأ تخطيط الانتقال في الخطة عند 16 سنة أو قبلها، وعند 14 في بعض الولايات.",
    note: "الأعمار من نظام أمريكي، وليست حكمًا نظاميًا في الإمارات.",
    refs: [
      {
        passage_id: "HKB-FED-1056",
        sha: "50ba83721f1cfd5a",
        source: "دليل الانتقال إلى ما بعد المدرسة",
        publisher: "U.S. Department of Education, OSERS",
        year: 2020,
        page: 27,
      },
      {
        passage_id: "HKB-S237-006",
        sha: "cae010dda0381e16",
        source: "سلم التقييم الذاتي للخطة",
        publisher: "",
        year: 2025,
        page: 3,
      },
    ],
  },
  "P4-2": {
    strength: "direct",
    support: "تشمل مهارات الحياة اليومية إعداد الوجبات والميزانية والعناية بالمسكن والملابس.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-186",
        sha: "802dedcba4058d8c",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 102,
      },
      {
        passage_id: "HKB-S100-014",
        sha: "3fab107c15cc0464",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 13,
      },
    ],
  },
  "P4-3": {
    strength: "partial",
    support: "يتوفر لكل طالب نظام تواصل وظيفي يستخدمه في الاختيار وحل المشكلات.",
    note: "يسند وجود نظام تواصل، ولا يفصل أهداف التواصل الوظيفي.",
    refs: [
      {
        passage_id: "HKB-S100-009",
        sha: "675465bb476ae0ad",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 9,
      },
      {
        passage_id: "HKB-S101-004",
        sha: "3b4fb222a1a222e8",
        source: "دليل التقييم التعاوني لتخطيط الانتقال",
        publisher: "NTACT:C",
        year: 2024,
        page: 5,
      },
    ],
  },
  "P4-4": {
    strength: "direct",
    support: "ترتبط المهارات الاجتماعية القوية بنجاح أكبر في العمل والمجتمع والدراسة.",
    note: "",
    refs: [
      {
        passage_id: "HKB-FED-020",
        sha: "767e3613c7405150",
        source: "بناء المهارات الاجتماعية والانفعالية",
        publisher: "U.S. Department of Education, OSERS",
        year: 2020,
        page: 40,
      },
      {
        passage_id: "HKB-S022-029",
        sha: "c7d0d2d5f52dcdb8",
        source: "سياسات الانتقال وممارساته في أربع دول",
        publisher: "Siska et al., JPPID",
        year: 2024,
        page: 6,
      },
    ],
  },
  "P4-5": {
    strength: "direct",
    support: "يشارك الطالب في وضع أهدافه وفي اجتماع خطته، ويتدرب على الاختيار واتخاذ القرار.",
    note: "",
    refs: [
      {
        passage_id: "HKB-FED-021",
        sha: "5f8484eae303036f",
        source: "خصائص تقرير المصير وكيف تنميه المدرسة",
        publisher: "U.S. Department of Education, OSERS",
        year: 2020,
        page: 41,
      },
      {
        passage_id: "HKB-S100-009",
        sha: "675465bb476ae0ad",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 9,
      },
    ],
  },
  "P4-6": {
    strength: "direct",
    support: "تشمل مهارات العمل السلوك المهني والبحث عن العمل والاحتفاظ به والتدريب في موقعه.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-185",
        sha: "925953b11af6735a",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 102,
      },
      {
        passage_id: "HKB-S101-004",
        sha: "3b4fb222a1a222e8",
        source: "دليل التقييم التعاوني لتخطيط الانتقال",
        publisher: "NTACT:C",
        year: 2024,
        page: 5,
      },
    ],
  },
  "P4-7": {
    strength: "direct",
    support: "الخبرات المجتمعية أنشطة خارج المدرسة يسندها تعليم داخل الصف وتوثيق للأداء.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S100-006",
        sha: "09f3a94dfc6c2eda",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 7,
      },
      {
        passage_id: "HKB-S252-184",
        sha: "672a4bf6152fb8ff",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 101,
      },
    ],
  },
  "P4-8": {
    strength: "direct",
    support: "إدارة الوقت والتنظيم ضمن مهارات العيش المستقل التي تُدرَّس بحسب التقييم.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S100-014",
        sha: "3fab107c15cc0464",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 13,
      },
      {
        passage_id: "HKB-S202-070",
        sha: "f82face8d61d9e9d",
        source: "حقيبة الإعداد للتعليم والتدريب بعد المدرسة",
        publisher: "NTACT:C",
        year: 2023,
        page: 36,
      },
    ],
  },
  "P4-9": {
    strength: "direct",
    support: "تُدرَّس مهارات ترفيه في المنزل والمجتمع، تُمارس فرديًا أو مع آخرين.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S100-015",
        sha: "9e8d876a8f2f3f20",
        source: "خريطة الموارد والتقييم الذاتي للمنبئات",
        publisher: "NTACT",
        year: 2019,
        page: 15,
      },
      {
        passage_id: "HKB-S202-070",
        sha: "f82face8d61d9e9d",
        source: "حقيبة الإعداد للتعليم والتدريب بعد المدرسة",
        publisher: "NTACT:C",
        year: 2023,
        page: 36,
      },
    ],
  },
  "P4-10": {
    strength: "direct",
    support: "تصف أهداف ما بعد المدرسة ما سيفعله الطالب في العمل والتعليم والعيش المستقل.",
    note: "",
    refs: [
      {
        passage_id: "HKB-S252-121",
        sha: "1143e74e90533ca0",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 68,
      },
      {
        passage_id: "HKB-S251-056",
        sha: "0551ce37dc7fc7d4",
        source: "دليل نيويورك لجودة الخطة وتنفيذها",
        publisher: "New York State Education Department",
        year: 2010,
        page: 29,
      },
    ],
  },
  "P4-11": {
    strength: "direct",
    support: "تُبنى أهداف ما بعد المدرسة على تقييم انتقالي مناسب للعمر يكشف الاحتياجات والميول.",
    note: "",
    refs: [
      {
        passage_id: "HKB-FED-008",
        sha: "3ab12182cebd8a72",
        source: "تقييمات الانتقال المناسبة للعمر أساس الأهداف",
        publisher: "U.S. Department of Education, OSERS",
        year: 2020,
        page: 15,
      },
      {
        passage_id: "HKB-S252-124",
        sha: "85c8cc3d582216ad",
        source: "دليل ميسيسيبي لتطوير الخطة",
        publisher: "Mississippi Department of Education",
        year: 2020,
        page: 70,
      },
    ],
  },
};

/** مرجع مختصر للعرض: اسم المصدر والناشر والصفحة */
export const evidenceCitation = (e: CriterionEvidence): string =>
  e.refs.map((r) => `${r.source}${r.publisher ? ` (${r.publisher})` : ""}، ص ${r.page}`).join("؛ ");
