import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Dict = {
  nav: { home: string; who: string; services: string; clients: string; about: string; team: string; contact: string };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    title3: string;
    subtitle: string;
    ctaServices: string;
    ctaWho: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
  };
  who: {
    eyebrow: string;
    heading: string;
    p1a: string;
    p1b: string;
    p2: string;
    bullets: string[];
  };
  clients: { eyebrow: string; heading: string; subtitle: string; list: string[] };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: { title: string; desc: string }[];
    details: { intro: string; highlights: string[]; approach: string }[];
    detailCta: string;
    detailBack: string;
    detailWhat: string;
    detailHighlights: string;
    detailApproach: string;
    detailOthers: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    pills: [string, string][];
    values: { title: string; desc: string }[];
  };
  team: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    members: { name: string; role: string; bio: string }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formMessage: string;
    formSubmit: string;
    hours: string;
    hoursValue: string;
  };
  footer: {
    tagline: string;
    getInTouch: string;
    address: string;
    navigate: string;
    rights: string;
    disciplines: string;
  };
  common: { learnMore: string; readMore: string; backHome: string };
};

const en: Dict = {
  nav: { home: "Home", who: "Who We Are", services: "Services", clients: "Clients", about: "About", team: "Team", contact: "Contact" },
  hero: {
    badge: "Established Consultancy · Alexandria, Egypt",
    title1: "Financial, Legal &",
    title2: "Management",
    title3: "Consultancy.",
    subtitle:
      "AXE Capital develops economic, legal and financial services for Egypt's largest corporate groups — delivering distinguished expertise at the most appropriate cost.",
    ctaServices: "Explore Services",
    ctaWho: "Who We Are",
    stat1Label: "Corporate Clients",
    stat2Label: "Service Lines",
    stat3Label: "Advisory Team",
  },
  who: {
    eyebrow: "Who We Are",
    heading: "Consultancy built for enterprise scale.",
    p1a: "We are ",
    p1b: " — specialists in financial, legal, management consultancy and commercial collection.",
    p2: "Our mission is to deliver distinguished services across every field within our specialization — at the most appropriate cost, and always with the integrity of the profession.",
    bullets: [
      "Economic, financial, tax and specialized consultants on staff",
      "Enterprise-grade advisory across regulated sectors",
      "Long-term relationships with leading Egyptian groups",
    ],
  },
  clients: {
    eyebrow: "Our Clients",
    heading: "Trusted by leading groups.",
    subtitle:
      "A portfolio of established partners and clients across manufacturing, retail, logistics, food, hospitality and financial services.",
    list: [
      "Madar Group Egypt for Chemicals",
      "Khalil Pharmacies Group",
      "Ayman Shaheen Group — Import & Export",
      "Ithmar International — Food Industries",
      "OWL Cafe Group",
      "The Arab Developers Company",
      "The Dairy Cow Factory",
      "Bona Factory for Food Industries",
      "Englander American Group (Mattresses)",
      "Tulip Factory — Plastic & Detergents Export",
      "Master Shipping Logistics",
      "Souhoola Co.",
      "Valu Co.",
    ],
  },
  services: {
    eyebrow: "Services",
    heading: "What we deliver.",
    subtitle:
      "Eight specialized practice areas, one integrated team of economic, financial, tax and specialized advisors.",
    items: [
      { title: "Financial Advisory", desc: "Strategic financial planning, capital structure and performance advisory tailored to enterprise needs." },
      { title: "Management Consultancy", desc: "Operational and organizational consulting to improve efficiency, governance and growth." },
      { title: "Legal Advisory", desc: "Corporate legal counsel, contracts and regulatory compliance across sectors." },
      { title: "Financing Consultations", desc: "Guidance on the Presidency Initiative and enterprise financing programs." },
      { title: "Real Estate Loans", desc: "End-to-end consultancy on real estate financing structures and approvals." },
      { title: "Feasibility Studies", desc: "In-depth economic and technical studies to validate and de-risk your projects." },
      { title: "Commercial Collection", desc: "Professional debt recovery and receivables management for corporate portfolios." },
      { title: "Project & Asset Management", desc: "Specialized consulting for project execution and long-term asset performance." },
    ],
    details: [
      {
        intro: "Strategic financial planning designed for boards and executives — from capital structure to cash flow discipline. We translate financial complexity into decisions leadership can act on with confidence.",
        highlights: [
          "Capital structure & funding strategy",
          "Budgeting, forecasting and KPI frameworks",
          "Performance and profitability reviews",
          "M&A support and financial due diligence",
        ],
        approach: "We embed with your finance team, benchmark against sector peers, and deliver actionable roadmaps — not just reports.",
      },
      {
        intro: "Operational and organizational consulting that improves how your enterprise runs day to day — from governance to execution — with measurable efficiency and growth outcomes.",
        highlights: [
          "Organizational design and governance frameworks",
          "Process re-engineering and operational efficiency",
          "Performance management systems",
          "Change management and transformation support",
        ],
        approach: "We combine analytical rigor with hands-on execution — designing playbooks your teams can own long after we hand over.",
      },
      {
        intro: "Corporate legal counsel for regulated industries. Our practice covers everything from contracts and compliance to disputes and structuring — always aligned with your commercial strategy.",
        highlights: [
          "Corporate contracts drafting and review",
          "Regulatory compliance across sectors",
          "Commercial dispute strategy",
          "Corporate structuring and governance",
        ],
        approach: "We work as an extension of your legal team, protecting downside while unlocking commercial upside.",
      },
      {
        intro: "End-to-end guidance on the Presidency Initiative and enterprise financing programs available in Egypt — from eligibility assessment to full application and approval.",
        highlights: [
          "Eligibility assessment and program matching",
          "Financing structuring and documentation",
          "Bank and lender negotiations",
          "Post-approval monitoring and compliance",
        ],
        approach: "We navigate the process, coordinate lenders, and secure the terms that fit your enterprise's growth plan.",
      },
      {
        intro: "Specialized consultancy for real estate financing — from structuring the deal to managing the approval process with banks and regulators.",
        highlights: [
          "Real estate financing structures",
          "Valuation and feasibility support",
          "Bank approval and documentation",
          "Portfolio-level financing strategy",
        ],
        approach: "Our real estate advisory blends legal, financial and regulatory expertise into a single, coordinated mandate.",
      },
      {
        intro: "Deep economic and technical feasibility studies that validate business ideas, de-risk investments, and unlock financing conversations with confidence.",
        highlights: [
          "Market and demand analysis",
          "Technical and operational feasibility",
          "Financial modeling and scenario testing",
          "Risk assessment and mitigation strategy",
        ],
        approach: "We produce bankable studies — the kind lenders, investors and boards actually rely on to move forward.",
      },
      {
        intro: "Professional receivables management and commercial debt recovery for corporate portfolios — protecting cash flow while preserving key commercial relationships.",
        highlights: [
          "Portfolio segmentation and prioritization",
          "Amicable recovery and negotiation",
          "Legal escalation when required",
          "Reporting and cash-flow visibility",
        ],
        approach: "We recover what's owed with discipline and diplomacy — treating every debtor as a future customer.",
      },
      {
        intro: "Specialized consulting across the full project lifecycle — from planning and execution to long-term asset performance and portfolio optimization.",
        highlights: [
          "Project planning and execution oversight",
          "Asset performance monitoring",
          "Portfolio strategy and optimization",
          "Vendor and contractor governance",
        ],
        approach: "We help owners protect the value of their projects and assets across their entire lifecycle.",
      },
    ],
    detailCta: "Discuss this service",
    detailBack: "All services",
    detailWhat: "What we do",
    detailHighlights: "Key capabilities",
    detailApproach: "Our approach",
    detailOthers: "Other services",
  },
  about: {
    eyebrow: "About Us",
    heading: "A consultancy defined by discipline.",
    p1: "AXE Capital is honored to provide distinguished services across every field within its specialization — delivering the best outcomes at the most appropriate cost, alongside the professional integrity our clients expect.",
    p2: "Our practice brings together economic, financial, tax and specialized advisors, working across administrative, financial, legal and collection mandates. We serve some of Egypt's most recognized corporate groups.",
    pills: [
      ["Administrative", "Consultancy"],
      ["Financial", "Advisory"],
      ["Legal", "Counsel"],
      ["Commercial", "Collection"],
    ],
    values: [
      { title: "Integrity", desc: "Professional ethics guide every engagement, without exception." },
      { title: "Expertise", desc: "A senior bench of specialists across finance, law and management." },
      { title: "Precision", desc: "Enterprise-grade rigor in analysis, documentation and execution." },
      { title: "Partnership", desc: "Long-term relationships built on trust and measurable outcomes." },
    ],
  },
  team: {
    eyebrow: "Our Team",
    heading: "Senior advisors, integrated practice.",
    subtitle:
      "An interdisciplinary bench of economic, financial, tax, legal and management specialists — working as one team on every mandate.",
    members: [
      { name: "Managing Partner", role: "Financial & Management Advisory", bio: "Leads enterprise engagements across capital structure, governance and growth strategy." },
      { name: "Head of Legal", role: "Corporate Counsel", bio: "Corporate contracts, regulatory compliance and dispute strategy for large groups." },
      { name: "Head of Tax", role: "Tax Advisory", bio: "Tax planning, audits and specialized structuring for Egyptian corporates." },
      { name: "Head of Collection", role: "Commercial Collection", bio: "Receivables management and professional debt recovery for corporate portfolios." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's start a conversation.",
    subtitle: "Reach our advisory team directly — we respond within one business day.",
    formName: "Full name",
    formEmail: "Email address",
    formPhone: "Phone",
    formMessage: "How can we help?",
    formSubmit: "Send message",
    hours: "Office Hours",
    hoursValue: "Sunday – Thursday · 9:00 – 17:00",
  },
  footer: {
    tagline:
      "Administrative, Financial, Legal and Collection Consultant — serving Egypt's largest corporate groups.",
    getInTouch: "Get in touch",
    address: "Al-Thuraya, 1 Adnan Madani Street, off the Corniche — Floor 1, Apartment No. 2",
    navigate: "Navigate",
    rights: "All rights reserved.",
    disciplines: "Financial · Legal · Management · Collection",
  },
  common: { learnMore: "Learn more", readMore: "Read more", backHome: "Back to home" },
};

const ar: Dict = {
  nav: { home: "الرئيسية", who: "من نحن", services: "خدماتنا", clients: "عملاؤنا", about: "عن الشركة", team: "الفريق", contact: "تواصل معنا" },
  hero: {
    badge: "شركة استشارات معتمدة · الإسكندرية، مصر",
    title1: "استشارات مالية،",
    title2: "قانونية",
    title3: "وإدارية.",
    subtitle:
      "شركة أكس كابيتال متخصصة في تطوير الخدمات الاقتصادية والقانونية والتمويلية لكبرى الشركات المصرية — بأعلى جودة وأنسب التكاليف.",
    ctaServices: "استكشف خدماتنا",
    ctaWho: "من نحن",
    stat1Label: "عميل مؤسسي",
    stat2Label: "خطوط خدمة",
    stat3Label: "فريق استشاري",
  },
  who: {
    eyebrow: "من نحن",
    heading: "استشارات على مستوى المؤسسات الكبرى.",
    p1a: "نحن ",
    p1b: " — متخصصون في الاستشارات المالية والقانونية والإدارية والتحصيل التجاري.",
    p2: "مهمتنا تقديم خدمات متميزة في كافة المجالات ضمن نطاق تخصصنا، بأنسب التكاليف، وبالتزام كامل بأخلاقيات المهنة.",
    bullets: [
      "نخبة من الاستشاريين الاقتصاديين والماليين والضريبيين والمتخصصين",
      "استشارات بمعايير المؤسسات الكبرى عبر القطاعات المنظمة",
      "علاقات طويلة الأمد مع كبرى المجموعات المصرية",
    ],
  },
  clients: {
    eyebrow: "عملاؤنا",
    heading: "ثقة كبرى المجموعات.",
    subtitle:
      "محفظة من الشركاء والعملاء الرائدين في التصنيع والتجزئة واللوجستيات والأغذية والضيافة والخدمات المالية.",
    list: [
      "مدار جروب مصر للكيماويات",
      "مجموعة صيدليات خليل",
      "مجموعة أيمن شاهين للاستيراد والتصدير",
      "مجموعة إثمار الدولية للصناعات الغذائية",
      "مجموعة كافيهات OWL",
      "شركة المطورون العرب",
      "مصنع البقرة الحلوب للسمنة",
      "مصنع بونا للصناعات الغذائية",
      "مجموعة إنجلندر الأمريكية (للمراتب)",
      "مصنع تيوليب للعبوات البلاستيكية والمنظفات",
      "ماستر شيبينج لوجيستكس",
      "شركة سهولة",
      "شركة فاليو",
    ],
  },
  services: {
    eyebrow: "خدماتنا",
    heading: "ما نقدمه.",
    subtitle:
      "ثمانية مجالات تخصصية، وفريق متكامل من الاستشاريين الاقتصاديين والماليين والضريبيين والمتخصصين.",
    items: [
      { title: "الاستشارات المالية", desc: "تخطيط مالي استراتيجي، هيكلة رأس المال، واستشارات الأداء للمؤسسات." },
      { title: "الاستشارات الإدارية", desc: "استشارات تشغيلية وتنظيمية لتحسين الكفاءة والحوكمة والنمو." },
      { title: "الاستشارات القانونية", desc: "استشارات قانونية للشركات، صياغة العقود، والامتثال التنظيمي." },
      { title: "استشارات التمويل", desc: "إرشاد شامل لمبادرة رئيس الجمهورية وبرامج تمويل المؤسسات." },
      { title: "التمويل العقاري", desc: "استشارات متكاملة لهياكل التمويل العقاري وإجراءات الاعتماد." },
      { title: "دراسات الجدوى", desc: "دراسات اقتصادية وفنية معمقة للتحقق من مشروعاتك وتقليل مخاطرها." },
      { title: "التحصيل التجاري", desc: "استرداد الديون وإدارة المستحقات باحترافية للمحافظ المؤسسية." },
      { title: "إدارة المشروعات والأصول", desc: "استشارات متخصصة في تنفيذ المشروعات وأداء الأصول." },
    ],
    details: [
      {
        intro: "تخطيط مالي استراتيجي مصمم للإدارات التنفيذية والمجالس — من هيكلة رأس المال إلى انضباط التدفقات النقدية. نحول التعقيد المالي إلى قرارات واضحة يمكن للقيادة تنفيذها بثقة.",
        highlights: [
          "هيكلة رأس المال واستراتيجية التمويل",
          "الموازنات والتنبؤات وأطر مؤشرات الأداء",
          "مراجعات الأداء والربحية",
          "دعم الاندماج والاستحواذ والفحص المالي",
        ],
        approach: "نعمل جنبًا إلى جنب مع فريقك المالي، ونقارن بالمعايير القطاعية، ونقدم خرائط طريق قابلة للتنفيذ — وليس مجرد تقارير.",
      },
      {
        intro: "استشارات تشغيلية وتنظيمية تحسّن طريقة إدارة مؤسستك يوميًا — من الحوكمة إلى التنفيذ — بنتائج قابلة للقياس في الكفاءة والنمو.",
        highlights: [
          "التصميم التنظيمي وأطر الحوكمة",
          "إعادة هندسة العمليات والكفاءة التشغيلية",
          "أنظمة إدارة الأداء",
          "إدارة التغيير ودعم التحول المؤسسي",
        ],
        approach: "نجمع بين الدقة التحليلية والتنفيذ العملي — نصمم أدلة عمل يستطيع فريقك امتلاكها بعد انتهاء التكليف.",
      },
      {
        intro: "استشارات قانونية للشركات في القطاعات المنظمة. تغطي ممارستنا كل شيء من العقود والامتثال إلى النزاعات والهيكلة — دائمًا بما يتماشى مع استراتيجيتك التجارية.",
        highlights: [
          "صياغة ومراجعة عقود الشركات",
          "الامتثال التنظيمي عبر القطاعات",
          "استراتيجية النزاعات التجارية",
          "الهيكلة القانونية للشركات والحوكمة",
        ],
        approach: "نعمل كامتداد لفريقك القانوني — نحمي من المخاطر ونفتح فرصًا تجارية.",
      },
      {
        intro: "إرشاد متكامل حول مبادرة رئيس الجمهورية وبرامج تمويل المؤسسات المتاحة في مصر — من تقييم الأهلية إلى التقديم والاعتماد الكامل.",
        highlights: [
          "تقييم الأهلية ومطابقة البرامج",
          "هيكلة التمويل وإعداد المستندات",
          "التفاوض مع البنوك والممولين",
          "المتابعة والامتثال بعد الاعتماد",
        ],
        approach: "نتنقل عبر العملية، وننسق مع الممولين، ونضمن الشروط المناسبة لخطة نمو مؤسستك.",
      },
      {
        intro: "استشارات متخصصة في التمويل العقاري — من هيكلة الصفقة إلى إدارة عملية الاعتماد مع البنوك والجهات التنظيمية.",
        highlights: [
          "هياكل التمويل العقاري",
          "دعم التقييم ودراسات الجدوى",
          "الاعتماد البنكي والمستندات",
          "استراتيجية تمويل المحفظة العقارية",
        ],
        approach: "تجمع استشاراتنا العقارية بين الخبرة القانونية والمالية والتنظيمية في تكليف واحد منسق.",
      },
      {
        intro: "دراسات جدوى اقتصادية وفنية معمقة تتحقق من الأفكار التجارية، وتقلل مخاطر الاستثمار، وتفتح باب الحوار التمويلي بثقة.",
        highlights: [
          "تحليل السوق والطلب",
          "الجدوى الفنية والتشغيلية",
          "النمذجة المالية واختبار السيناريوهات",
          "تقييم المخاطر واستراتيجية التخفيف",
        ],
        approach: "نُنتج دراسات قابلة للتمويل — النوع الذي يعتمد عليه الممولون والمستثمرون والمجالس فعليًا للمضي قدمًا.",
      },
      {
        intro: "إدارة مستحقات واسترداد ديون تجارية باحترافية للمحافظ المؤسسية — نحمي التدفق النقدي مع الحفاظ على العلاقات التجارية المهمة.",
        highlights: [
          "تقسيم المحفظة وترتيب الأولويات",
          "التسويات الودية والتفاوض",
          "التصعيد القانوني عند الحاجة",
          "التقارير ووضوح التدفق النقدي",
        ],
        approach: "نسترد المستحقات بانضباط ودبلوماسية — نتعامل مع كل مدين كعميل مستقبلي.",
      },
      {
        intro: "استشارات متخصصة عبر دورة حياة المشروع كاملة — من التخطيط والتنفيذ إلى أداء الأصول طويل المدى وتحسين المحفظة.",
        highlights: [
          "تخطيط المشروعات والإشراف على التنفيذ",
          "متابعة أداء الأصول",
          "استراتيجية المحفظة والتحسين",
          "حوكمة الموردين والمقاولين",
        ],
        approach: "نساعد المُلاك على حماية قيمة مشروعاتهم وأصولهم عبر دورة حياتها بالكامل.",
      },
    ],
    detailCta: "ناقش هذه الخدمة",
    detailBack: "كل الخدمات",
    detailWhat: "ما نقدمه",
    detailHighlights: "أهم القدرات",
    detailApproach: "منهجيتنا",
    detailOthers: "خدمات أخرى",
  },
  about: {
    eyebrow: "عن الشركة",
    heading: "شركة استشارات تُعرف بالانضباط.",
    p1: "تتشرف شركة أكس كابيتال بتقديم خدماتها المتميزة في كافة المجالات ضمن نطاق تخصصها — لتحقق أفضل النتائج بأنسب التكاليف، مع الالتزام الكامل بأخلاقيات المهنة.",
    p2: "يجمع فريقنا استشاريين اقتصاديين وماليين وضريبيين ومتخصصين، ويعمل عبر التكليفات الإدارية والمالية والقانونية والتحصيل. نخدم أبرز المجموعات المصرية بنهج شريك داخلي.",
    pills: [
      ["إدارية", "استشارات"],
      ["مالية", "استشارات"],
      ["قانونية", "استشارات"],
      ["تجارية", "تحصيل"],
    ],
    values: [
      { title: "النزاهة", desc: "أخلاقيات المهنة توجه كل تكليف، دون استثناء." },
      { title: "الخبرة", desc: "فريق كبير من المتخصصين في المالية والقانون والإدارة." },
      { title: "الدقة", desc: "معايير المؤسسات الكبرى في التحليل والتوثيق والتنفيذ." },
      { title: "الشراكة", desc: "علاقات طويلة الأمد مبنية على الثقة والنتائج القابلة للقياس." },
    ],
  },
  team: {
    eyebrow: "فريقنا",
    heading: "استشاريون كبار، ممارسة متكاملة.",
    subtitle:
      "فريق متعدد التخصصات من المتخصصين في الاقتصاد والمالية والضرائب والقانون والإدارة — يعمل كفريق واحد في كل تكليف.",
    members: [
      { name: "الشريك الإداري", role: "الاستشارات المالية والإدارية", bio: "يقود التكليفات المؤسسية في هيكلة رأس المال والحوكمة واستراتيجية النمو." },
      { name: "رئيس الشؤون القانونية", role: "المستشار القانوني للشركات", bio: "عقود الشركات والامتثال التنظيمي واستراتيجية التقاضي للمجموعات الكبرى." },
      { name: "رئيس الشؤون الضريبية", role: "الاستشارات الضريبية", bio: "التخطيط الضريبي والفحص والهيكلة المتخصصة للشركات المصرية." },
      { name: "رئيس التحصيل", role: "التحصيل التجاري", bio: "إدارة المستحقات واسترداد الديون باحترافية للمحافظ المؤسسية." },
    ],
  },
  contact: {
    eyebrow: "تواصل",
    heading: "لنبدأ الحوار.",
    subtitle: "تواصل مع فريقنا الاستشاري مباشرةً — نرد خلال يوم عمل واحد.",
    formName: "الاسم بالكامل",
    formEmail: "البريد الإلكتروني",
    formPhone: "الهاتف",
    formMessage: "كيف يمكننا مساعدتك؟",
    formSubmit: "إرسال الرسالة",
    hours: "ساعات العمل",
    hoursValue: "الأحد – الخميس · 9:00 – 17:00",
  },
  footer: {
    tagline:
      "استشاري إداري ومالي وقانوني وتحصيل — نخدم كبرى المجموعات المصرية.",
    getInTouch: "تواصل معنا",
    address: "الثريا، 1 شارع عدنان مدني المتفرع من الكورنيش — الدور الأول، شقة رقم 2",
    navigate: "روابط",
    rights: "جميع الحقوق محفوظة.",
    disciplines: "مالية · قانونية · إدارية · تحصيل",
  },
  common: { learnMore: "المزيد", readMore: "اقرأ المزيد", backHome: "العودة للرئيسية" },
};

const dictionaries: Record<Lang, Dict> = { en, ar };

type Ctx = {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  toggle: () => void;
  transitioning: boolean;
};
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("lang") as Lang | null)) || null;
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const changeLang = (l: Lang) => {
    if (l === lang || transitioning) return;
    setTransitioning(true);
    window.setTimeout(() => setLangState(l), 320);
    window.setTimeout(() => setTransitioning(false), 360);
  };

  const setLang = (l: Lang) => changeLang(l);
  const toggle = () => changeLang(lang === "en" ? "ar" : "en");

  return (
    <I18nContext.Provider value={{ lang, t: dictionaries[lang], setLang, toggle, transitioning }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
