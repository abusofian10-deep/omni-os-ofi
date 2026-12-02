export type Lang = 'ar' | 'en';

export interface SkuCostItem {
  id: string;
  name: { ar: string; en: string };
  unit: { ar: string; en: string };
  rawMaterial: number;
  packaging: number;
  scrapPct: number;
  scrapAmount: number;
  overhead: number;
  unitCost: number;
  wholesalePrice: number;
  grossMarginPct: number;
  monthlyTargetUnits: number;
  status: { ar: string; en: string };
}

export interface GovernanceGate {
  id: number;
  number: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  description: { ar: string; en: string };
  problemSolved: { ar: string; en: string };
  technicalMechanism: { ar: string; en: string };
  kpis: { ar: string; en: string }[];
  tags: { ar: string; en: string }[];
}

export interface WorkflowStep {
  step: string;
  title: { ar: string; en: string };
  action: { ar: string; en: string };
  gateBadge: string;
  gateDesc: { ar: string; en: string };
  icon: string;
}

export interface OmniosTier {
  id: string;
  tier: string;
  badge: { ar: string; en: string };
  title: { ar: string; en: string };
  target: { ar: string; en: string };
  features: { ar: string; en: string }[];
  status: 'active' | 'growth' | 'enterprise';
  highlight: { ar: string; en: string };
}

export interface TimelineWeek {
  week: number;
  badge: { ar: string; en: string };
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  deliverables: { ar: string; en: string }[];
  focusRole: { ar: string; en: string };
  milestone: { ar: string; en: string };
}

// 5 Factory Production Lines (5 خطوط إنتاج)
export const PRODUCTION_LINES_DATA: SkuCostItem[] = [
  {
    id: 'milk-powder',
    name: { ar: 'خط الحليب المجفف (كيس عائلي 2.25 كجم)', en: 'Milk Powder Line (2.25 kg Family Pouch)' },
    unit: { ar: 'كيس 2.25 كجم', en: '2.25 kg pouch' },
    rawMaterial: 1.420,
    packaging: 0.180,
    scrapPct: 1.1,
    scrapAmount: 0.018,
    overhead: 0.150,
    unitCost: 1.768,
    wholesalePrice: 2.350,
    grossMarginPct: 24.8,
    monthlyTargetUnits: 15000,
    status: { ar: 'خط تشغيلي رئيسي', en: 'Core Operating Line' },
  },
  {
    id: 'tea-premium',
    name: { ar: 'خط الشاي الفاخر (كرتون 100 كيس فلتر)', en: 'Premium Tea Line (100 Bags Carton)' },
    unit: { ar: 'كرتون 100 كيس', en: '100-bag carton' },
    rawMaterial: 0.650,
    packaging: 0.120,
    scrapPct: 0.8,
    scrapAmount: 0.006,
    overhead: 0.090,
    unitCost: 0.866,
    wholesalePrice: 1.200,
    grossMarginPct: 27.8,
    monthlyTargetUnits: 25000,
    status: { ar: 'خط تشغيلي عالي الدوران', en: 'High Velocity Line' },
  },
  {
    id: 'coffee-turkish',
    name: { ar: 'خط البن والقهوة (عبوة 500 جم محمص ومطحون)', en: 'Roasted Coffee Line (500g Valve Pouch)' },
    unit: { ar: 'عبوة 500 جم صمام', en: '500g valve pouch' },
    rawMaterial: 0.950,
    packaging: 0.140,
    scrapPct: 1.3,
    scrapAmount: 0.014,
    overhead: 0.120,
    unitCost: 1.224,
    wholesalePrice: 1.750,
    grossMarginPct: 30.1,
    monthlyTargetUnits: 12000,
    status: { ar: 'أعلى هامش ربحي', en: 'Highest Margin Line' },
  },
  {
    id: 'cooking-oil',
    name: { ar: 'خط زيوت الطعام (زجاجة 1.5 لتر PET نقية)', en: 'Cooking Oil Line (1.5L PET Pure Oil)' },
    unit: { ar: 'زجاجة 1.5 لتر', en: '1.5L PET bottle' },
    rawMaterial: 0.880,
    packaging: 0.160,
    scrapPct: 1.0,
    scrapAmount: 0.010,
    overhead: 0.110,
    unitCost: 1.160,
    wholesalePrice: 1.450,
    grossMarginPct: 20.0,
    monthlyTargetUnits: 30000,
    status: { ar: 'خط توسعي عالي الحجم', en: 'High Volume Expansion' },
  },
  {
    id: 'mozzarella-cheese',
    name: { ar: 'خط جبنة الموتزاريلا (صافي جولد مبشور 1 كجم)', en: 'Mozzarella Cheese Line (Safi GOLD 1 kg IQF)' },
    unit: { ar: 'كيس تبريد 1 كجم', en: '1 kg cold-chain pouch' },
    rawMaterial: 1.950,
    packaging: 0.220,
    scrapPct: 1.4,
    scrapAmount: 0.030,
    overhead: 0.280,
    unitCost: 2.480,
    wholesalePrice: 3.400,
    grossMarginPct: 27.1,
    monthlyTargetUnits: 18000,
    status: { ar: 'سلسلة تبريد حرجة (2°م - 4°م)', en: 'Critical Cold Chain (2°C - 4°C)' },
  },
];

// Compatibility alias
export const SKU_COST_DATA = PRODUCTION_LINES_DATA;

// 6 Governed Steps: Daily Factory Workflow (رحلة العمل اليومية داخل المصنع)
export const DAILY_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: { ar: 'الشراء والاعتماد', en: 'Purchase & Approval' },
    action: {
      ar: 'يقوم موظف المصنع برفع طلب شراء إلكتروني للخامات أو مواد التعبئة والتغليف.',
      en: 'Factory staff submits a digital raw material or packaging requisition.',
    },
    gateBadge: 'DoA Gate',
    gateDesc: {
      ar: 'توقف آلي للطلب إذا تجاوز السقف وإشعار فوري للملاك على الهاتف للاعتماد أو الرفض.',
      en: 'Auto-pauses POs above threshold & alerts Owners on mobile to Approve/Reject.',
    },
    icon: 'ShoppingCart',
  },
  {
    step: '02',
    title: { ar: 'الاستلام والمخزن', en: 'Warehouse & 3-Way Match' },
    action: {
      ar: 'تسجيل الدفعة وتاريخ الصلاحية (FEFO)، والحرارة اليومية لغرف جبنة صافي جولد (2°م - 4°م).',
      en: 'Warehouse logs Batch, Expiry (FEFO), and Mozzarella cold-room temp (2°C–4°C).',
    },
    gateBadge: '3-Way Match',
    gateDesc: {
      ar: 'منع سداد المورد نهائياً إلا بعد تطابق أمر الشراء + محضر الاستلام + فاتورة المورد.',
      en: 'Zero supplier payment release unless PO, Goods Receipt & Tax Invoice match.',
    },
    icon: 'Warehouse',
  },
  {
    step: '03',
    title: { ar: 'الإنتاج وضبط الهالك', en: 'Production & Scrap Control' },
    action: {
      ar: 'إصدار أوامر التشغيل اليومية لخطوط الإنتاج الخمسة وخصم الخامات وفق شجرة المواد (BOM).',
      en: 'Daily Job Orders across 5 production lines deducting raw materials per BOM recipe.',
    },
    gateBadge: 'Yield Alert',
    gateDesc: {
      ar: 'إنذار أحمر فوري لإدارة المصنع إذا تجاوزت نسبة الهالك الفعلي 1.5%.',
      en: 'Instant red alert to factory management if actual scrap exceeds 1.5%.',
    },
    icon: 'Factory',
  },
  {
    step: '04',
    title: { ar: 'التكاليف والحسابات (صفر إكسيل)', en: 'Costing & Finance (Zero Excel)' },
    action: {
      ar: 'احتساب تكلفة الوحدة وهامش الربح الحقيقي لكل خط إنتاج آلياً، وتسجيل حركة النقدية اليومية.',
      en: 'Real unit cost & margin calculated automatically per line; accountant logs daily Cash In/Out.',
    },
    gateBadge: 'Zero Excel',
    gateDesc: {
      ar: 'معادلات تكلفة مغلقة، تقرير أرباح وخسائر تشغيلي، وتصدير مدقق للمحاسب القانوني.',
      en: 'Locked cost formulas, live Operational P&L, and audit-ready statutory export.',
    },
    icon: 'Calculator',
  },
  {
    step: '05',
    title: { ar: 'المبيعات والائتمان والتسليم', en: 'Sales, Credit & Delivery' },
    action: {
      ar: 'إنشاء أمر البيع لعملاء الجملة والهايبرماركت، الفحص قبل الخروج (QC)، وتسليم الطلبية.',
      en: 'B2B sales order generated, inspected by QC (Pre-Dispatch), and delivered to client.',
    },
    gateBadge: 'Credit Gate + POD',
    gateDesc: {
      ar: 'حظر صرف البضاعة للمتعثرين وتوثيق استلام المتجر بصورة الفاتورة الموقعة والـ GPS.',
      en: 'Auto-blocks overdue accounts & captures signed mobile delivery photo with GPS.',
    },
    icon: 'Truck',
  },
  {
    step: '06',
    title: { ar: 'الموظفون ومتابعة الملاك', en: 'HR & Live Owner Control' },
    action: {
      ar: 'تسجيل الحضور، تنبيهات الإقامات وبطاقات الصحة، واحتساب حوافز تقليل الهالك أسبوعياً.',
      en: 'Staff attendance, 30-day visa/health-card alerts, and weekly low-waste incentives.',
    },
    gateBadge: 'Live Mobile View',
    gateDesc: {
      ar: 'شاشة موحدة تمنح الملاك والمدير العام رقابة لحظية شاملة على كل قرش وكل شحنة.',
      en: 'Unified executive screen empowering Owners & GM with 360° oversight.',
    },
    icon: 'Crown',
  },
];

// Core Digital Governance Gates (6 Active Gates matching all 8 Screens)
export const GOVERNANCE_GATES: GovernanceGate[] = [
  {
    id: 1,
    number: '01',
    title: { ar: 'بوابة الصلاحيات والاعتمادات (DoA Gate)', en: 'Delegation of Authority (DoA Gate)' },
    subtitle: { ar: 'المشتريات والمصروفات — حماية السيولة النقدية', en: 'Purchasing & Expenses — Capital Protection' },
    description: {
      ar: 'نظام اعتمادات هرمي يوقف أي طلب شراء يتجاوز سقف الصلاحية (1,000 ر.ع.) أو المورد غير المعتمد، ويرسل تنبيهاً فورياً للملاك على الهاتف للاعتماد أو الرفض مع حفظ الملاحظة وسبب القرار.',
      en: 'Hierarchical approval gate auto-pausing Purchase Requests > 1,000 OMR or unregistered vendors, notifying Owners on mobile for immediate approve/reject with documented reasons.',
    },
    problemSolved: {
      ar: 'يمنع التوريدات الفجائية غير المخططة وتراكم الالتزامات دون موافقة الملاك المسبقة.',
      en: 'Prevents unbudgeted spot orders and supplier commitments without prior owner sign-off.',
    },
    technicalMechanism: {
      ar: 'توجيه تلقائي للملاك لأي طلب يتجاوز 1,000 ر.ع. أو طلب اعتماد مورد جديد.',
      en: 'Auto-routing to Owners for any PR > 1,000 OMR or unregistered supplier approval.',
    },
    kpis: [
      { ar: '100% اعتمادات موثقة بالوقت والسبب', en: '100% Audit Logged with Time & Note' },
    ],
    tags: [
      { ar: 'المشتريات 03', en: 'Purchasing 03' },
      { ar: 'سقف 1,000 ر.ع.', en: '1,000 OMR Cap' },
      { ar: 'الملاك 08', en: 'Owners 08' },
    ],
  },
  {
    id: 2,
    number: '02',
    title: { ar: 'بوابة المطابقة الثلاثية (3-Way Match)', en: 'Supplier 3-Way Match Gate' },
    subtitle: { ar: 'المالية والمخزون والمشتريات — منع الصرف غير المطابق', en: 'Finance, Warehouse & Purchasing — Verified Disbursements' },
    description: {
      ar: 'قفل مالي يمنع قسم الحسابات من صرف أي مبلغ لمورد إلا بعد تطابق 3 مستندات حية: أمر الشراء المعتمد من الملاك (PO) + إذن استلام وصرف المخزن الفعلي (GRN) + الفاتورة الضريبية (VAT 5%).',
      en: 'Hard financial lock preventing vendor payment until 3 live records match: Approved PO (03/08) + Physical Warehouse GRN (02) + Supplier Tax Invoice (07).',
    },
    problemSolved: {
      ar: 'يقضي على سداد كميات ناقصة أو فواتير مكررة أو أسعار مخالفة للعروض المعتمدة.',
      en: 'Eliminates paying for short deliveries, duplicate bills, or unapproved price variances.',
    },
    technicalMechanism: {
      ar: 'زر اعتماد الصرف يبقى مقفلاً آلياً حتى اكتمال البنود الثلاثة.',
      en: 'Disbursement approval button stays locked until all 3 independent documents match.',
    },
    kpis: [
      { ar: 'صفر مدفوعات بدون إذن استلام فعلي', en: 'Zero Payments Without Physical GRN' },
    ],
    tags: [
      { ar: 'المالية 07', en: 'Finance 07' },
      { ar: 'المخزون 02', en: 'Warehouse 02' },
      { ar: 'المشتريات 03', en: 'Purchasing 03' },
    ],
  },
  {
    id: 3,
    number: '03',
    title: { ar: 'بوابة الائتمان والبيع الآجل (Credit Gate)', en: 'B2B Credit & Receivables Gate' },
    subtitle: { ar: 'المبيعات والعملاء — حماية رأس المال العامل', en: 'Sales & CRM — Working Capital Shield' },
    description: {
      ar: 'إيقاف تلقائي لطلبيات البيع والشحن لأي عميل أو هايبرماركت يتجاوز سقف الائتمان الممنوح له أو تتأخر فواتيره، مع عدم إتاحة الصرف إلا بعد رفع استثناء واعتماده رسمياً من الملاك في شاشة 08.',
      en: 'Automatic order & dispatch block for any account exceeding its credit limit or aging threshold until a management waiver is formally approved in Screen 08.',
    },
    problemSolved: {
      ar: 'يمنع تراكم الديون المتعثرة وتسرب البضائع عالية القيمة لعملاء متأخرين.',
      en: 'Prevents bad debt buildup and dispatching high-value stock to delinquent accounts.',
    },
    technicalMechanism: {
      ar: 'فحص فوري للرصيد القائم وأعمار الفواتير مع ربط مباشر بقفل الشحن في الجودة.',
      en: 'Real-time credit exposure and invoice aging validation synced directly to QC dispatch.',
    },
    kpis: [
      { ar: 'صفر شحنات خارجة بدون غطاء ائتماني', en: 'Zero Dispatches Without Credit Clearance' },
    ],
    tags: [
      { ar: 'المبيعات 05', en: 'Sales 05' },
      { ar: 'الذمم المدينة AR', en: 'AR Collections' },
      { ar: 'الملاك 08', en: 'Owners 08' },
    ],
  },
  {
    id: 4,
    number: '04',
    title: { ar: 'بوابة الإفراج الفني والجودة (QC Release & POD)', en: 'Technical QC Release & Digital POD Gate' },
    subtitle: { ar: 'الجودة والتسليم — حماية صُنع في عُمان', en: 'QC & Delivery — Made in Oman Protection' },
    description: {
      ar: 'استقلالية تامة للجودة: يُقفل إذن الشحن حتى استيفاء فحوصات اللحام والوزن وحرارة البراد (3.5°م) والعينة المحفوظة وسلامة الائتمان، مع توثيق التسليم بصورة الفاتورة الموقعة وGPS وإرسالها للمالية.',
      en: 'Independent QC lock requiring all 4 pre-dispatch inspections plus cleared credit, followed by GPS-stamped driver POD upload synced straight to Finance.',
    },
    problemSolved: {
      ar: 'يمنع خروج منتجات مخالفة للمواصفات أو فقدان فواتير التسليم عند المتاجر.',
      en: 'Eliminates hypermarket rejections and unverified delivery disputes.',
    },
    technicalMechanism: {
      ar: 'شرط مزدوج مقفل (اعتماد الجودة 06 + اعتماد الائتمان 05/08) قبل إصدار إذن الشحن.',
      en: 'Dual locked condition (QC Checks 06 + Credit Cleared 05/08) before printing dispatch.',
    },
    kpis: [
      { ar: '100% شحنات موثقة بالفحص والـ POD', en: '100% QC-Verified & POD-Backed Deliveries' },
    ],
    tags: [
      { ar: 'الجودة 06', en: 'QC & POD 06' },
      { ar: 'تبريد 2–4°م', en: 'Cold Chain' },
      { ar: 'المالية 07', en: 'Finance 07' },
    ],
  },
  {
    id: 5,
    number: '05',
    title: { ar: 'بوابة ضبط الهالك والـ BOM (Yield & Dual-Count)', en: 'Yield Control & Locked BOM Gate' },
    subtitle: { ar: 'الإنتاج والمخزون — فصل الصلاحيات والرقابة المزدوجة', en: 'Production & Warehouse — Dual-Count Integrity' },
    description: {
      ar: 'قفل كامل للكمية المصروفة من المخزن (02) داخل شاشة الإنتاج (04) للقراءة فقط، مع احتساب نسبة الهالك لحظياً وإطلاق تنبيه أحمر للملاك عند تجاوز 1.5% دون السماح بالإغلاق قبل توثيق السبب الفني.',
      en: 'Warehouse-issued qty is locked read-only inside Production (04), computing scrap % live and firing an Owners alert if > 1.5% with mandatory technical notes.',
    },
    problemSolved: {
      ar: 'يمنع التغطية على هدر الخامات أو تعديل كميات الصرف بين المخزن وصالة الإنتاج.',
      en: 'Eliminates hidden material waste and unauthorized edits between warehouse and plant floor.',
    },
    technicalMechanism: {
      ar: 'حقل منصرف مقفول للقراءة فقط في الإنتاج (04) وربط تلقائي بحافز الهالك في الموارد البشرية (01).',
      en: 'Read-only locked warehouse baseline in Dept 04 tied automatically to Dept 01 bonus.',
    },
    kpis: [
      { ar: 'سقف هالك أقل من 1.5% للخطوط الخمسة', en: '< 1.5% Scrap Ceiling Across 5 Lines' },
    ],
    tags: [
      { ar: 'الإنتاج 04', en: 'Production 04' },
      { ar: 'المخزون 02', en: 'Warehouse 02' },
      { ar: 'حماية الأرقام', en: 'Read-Only Lock' },
    ],
  },
  {
    id: 6,
    number: '06',
    title: { ar: 'بوابة الامتثال والرواتب (HR Compliance & WPS)', en: 'HR Compliance & WPS Payroll Gate' },
    subtitle: { ar: 'الموارد البشرية والملاك — انضباط الفريق والرواتب', en: 'HR & Owners — Staff Compliance & Payroll Control' },
    description: {
      ar: 'ربط تلقائي بين حافز الهالك الأسبوعي وأرقام الإنتاج الفعلية، وتنبيهات استباقية قبل 30 يوماً من انتهاء الإقامات والبطاقات الصحية، مع إغلاق ملف الرواتب (WPS) حتى اعتماده رسمياً من المدير العام والملاك.',
      en: 'Ties weekly crew bonuses directly to live production yield, issues 30-day Oman visa & health-card alerts, and locks the WPS bank file until formally approved by GM/Owners.',
    },
    problemSolved: {
      ar: 'يمنع صرف حوافز غير مستحقة عند ارتفاع الهالك أو غرامات انتهاء الإقامات والبطاقات الصحية.',
      en: 'Prevents unmerited bonuses during high-scrap weeks and eliminates visa/health-card fines.',
    },
    technicalMechanism: {
      ar: 'قفل تحويل بنكي WPS مقترن باعتماد الشاشة 08 وشارة هالك غير قابلة للتعديل من قسم 01.',
      en: 'WPS bank file lock tied to Screen 08 sign-off and read-only yield badge in Screen 01.',
    },
    kpis: [
      { ar: '100% التزام بحماية الأجور والوثائق', en: '100% WPS & Oman Labor Compliance' },
    ],
    tags: [
      { ar: 'الموارد البشرية 01', en: 'HR & WPS 01' },
      { ar: 'الملاك 08', en: 'Owners 08' },
      { ar: 'حماية الأجور', en: 'WPS Lock' },
    ],
  },
];

// OmniOS Tiers (OmniOS V1 → V2 → V3)
export const OMNIOS_TIERS: OmniosTier[] = [
  {
    id: 'v1',
    tier: 'OmniOS V1',
    badge: { ar: 'الباقة التأسيسية الشاملة — قيد التفعيل', en: 'Core Turnkey OS — Active Rollout' },
    title: { ar: 'التأسيس والتشغيل الكامل (صفر إكسيل)', en: 'Full Turnkey Operations (Zero Excel)' },
    target: { ar: 'مصممة خصيصاً لفريق الـ 11–25 موظفاً لإحكام الرقابة الكاملة', en: 'Tailored for 11–25 factory staff for end-to-end discipline' },
    features: [
      { ar: 'جميع الوحدات التشغيلية الثماني (مالية، مشتريات، إنتاج، مخزن، مبيعات، جودة، موارد بشرية، ولوحة الملاك).', en: 'All 8 operational modules (Finance, Purchasing, Production, Warehouse, CRM, QC, HR, Owner Mobile).' },
      { ar: 'استيراد فوري بنقرة واحدة (1-Click Import) لأي بيانات سابقة للخامات، العملاء، والموظفين.', en: '1-Click Excel/CSV import for any previous production, line, BOM, and customer data.' },
      { ar: 'ضبط التكلفة المعيارية والفعلية لخطوط الإنتاج الخمسة وربطها بنسبة الهالك اليومي (< 1.5%).', en: 'Standard & actual SKU Costing across all 5 production lines linked to daily scrap (< 1.5%).' },
      { ar: 'سلسلة تبريد جبنة صافي جولد (2°م - 4°م)، المطابقة الثلاثية 3-Way، وإثبات التسليم POD.', en: 'Safi GOLD cold chain (2°C–4°C), 3-Way Match validation, and mobile driver POD.' },
      { ar: 'دفاتر محاسبية متكاملة داخل النظام (سندات، مقبوضات، فواتير، وتصدير ضريبي لـ Oman VAT).', en: 'Integrated zero-excel financial books (P&L, cashflows, and audit-ready Oman VAT export).' },
    ],
    status: 'active',
    highlight: { ar: 'جاهزة للإطلاق في 3 أسابيع بدون تعطيل للمصنع', en: 'Deploys in 3 weeks with zero factory downtime' },
  },
  {
    id: 'v2',
    tier: 'OmniOS V2',
    badge: { ar: 'باقة النمو والتوسع — عند التوسع التجاري', en: 'Growth & Distribution Tier' },
    title: { ar: 'أتمتة الفانات والمستودعات الإقليمية', en: 'Van Sales & Regional Warehousing' },
    target: { ar: 'يتم تفعيلها تلقائياً عند تجاوز المبيعات 50 فاتورة يومياً أو إطلاق فانات التوزيع', en: 'Activated when sales exceed 50 invoices/day or direct Van Sales fleet launches' },
    features: [
      { ar: 'تطبيق محمول لأسطول فانات التوزيع المباشر (Van Sales) للبيع والفوترة الفورية في المحلات.', en: 'Direct Van Sales mobile app for field drivers with on-the-spot mobile invoice printing.' },
      { ar: 'إدارة المستودعات الإقليمية المتعددة (صلالة، صحار، نزوى) وتتبع حركة البضاعة العابرة.', en: 'Multi-warehouse inter-branch transfers across Salalah, Sohar, and Nizwa regional hubs.' },
      { ar: 'قراءة فواتير الموردين بالذكاء الاصطناعي (AI Invoice OCR) ومطابقتها آلياً دون كتابة يدوية.', en: 'AI-powered Supplier Invoice OCR reading and auto-matching without manual data entry.' },
      { ar: 'التنبؤ الذكي بالطلب واحتياجات شراء الخامات (Predictive Procurement Planning).', en: 'Predictive procurement algorithms forecasting raw material reorder points.' },
    ],
    status: 'growth',
    highlight: { ar: 'ترقية برمجية فورية في 48 ساعة بنفس هيكل قواعد البيانات', en: 'Instant 48-hour upgrade preserving 100% of V1 data' },
  },
  {
    id: 'v3',
    tier: 'OmniOS V3',
    badge: { ar: 'باقة المؤسسات الصناعية الكبرى', en: 'Industrial Enterprise Tier' },
    title: { ar: 'التحكم متعدد المصانع ووكلاء الذكاء الاصطناعي', en: 'Multi-Factory & Autonomous AI Agents' },
    target: { ar: 'مخصصة للمجمعات الصناعية متعددة المصانع وخطوط الإنتاج المؤتمتة بالكامل', en: 'Designed for multi-plant manufacturing complexes and high-speed robotic lines' },
    features: [
      { ar: 'لوحة تحكم مركزية لمجموعة المصانع والشركات الشقيقة (Multi-Company Consolidation).', en: 'Multi-company consolidated group P&L, balance sheets, and inter-company transfers.' },
      { ar: 'وكلاء ذكاء اصطناعي ذاتيو التشغيل (Autonomous AI Agents) لجدولة خطوط الإنتاج وتقليل الهالك.', en: 'Autonomous AI agents dynamically optimizing production scheduling and line throughput.' },
      { ar: 'ربط مباشر بحساسات إنترنت الأشياء (IoT Sensors) في ماكينات التعبئة والتغليف وثلاجات المصنع.', en: 'Direct IoT sensor integration with packaging machines and cold-storage refrigeration.' },
      { ar: 'بوابة إلكترونية للموردين والموزعين (B2B Self-Service Portal) لتتبع الطلبات والرصيد.', en: 'B2B self-service supplier & distributor portal for real-time order tracking and payments.' },
    ],
    status: 'enterprise',
    highlight: { ar: 'أعلى مستويات الأتمتة الصناعية المؤسسية', en: 'Top-tier enterprise automation & intelligence' },
  },
];

// 3-Week Turnkey Launch & Blueprint Plan (خطة الإطلاق خلال 3 أسابيع)
export const LAUNCH_WEEKS: TimelineWeek[] = [
  {
    week: 1,
    badge: { ar: 'الأسبوع الأول', en: 'Week 1' },
    title: { ar: 'اعتماد المخطط التنفيذي، بطاقات التكلفة، ومصفوفة DoA', en: 'Executive Blueprint, 5-Line Cost Cards & DoA Matrix' },
    subtitle: { ar: 'يبدأ الأسبوع الأول مباشرةً فور اعتماد الاتفاق والبدء في التنفيذ', en: 'Week 1 begins immediately upon agreement sign-off' },
    deliverables: [
      { ar: 'اعتماد المخطط التنفيذي التفصيلي وبطاقات التكلفة المعيارية للخطوط الخمسة (المواد الخام، التغليف، وسقف الهالك).', en: 'Approve the detailed Executive Blueprint and standard cost cards across all 5 production lines (raw materials, packaging, and yield caps).' },
      { ar: 'تثبيت مصفوفة الصلاحيات (DoA) وسقوف الاعتماد للملاك والمدير العام عبر المشتريات والائتمان والمصروفات والرواتب.', en: 'Establish official Delegation of Authority (DoA) thresholds for Owners & GM across purchasing, credit, expenses, and payroll.' },
      { ar: 'الاستيراد الفوري للبيانات السابقة (أرصدة المخازن، قوائم العملاء والموردين، وملفات الموظفين) لتصفير الإكسيل.', en: 'Immediate import of previous factory records (warehouse stock balances, client & supplier lists, and staff files) to retire Excel.' },
    ],
    focusRole: { ar: 'الملاك والمدير العام + المحاسب', en: 'Owners & GM + Accountant' },
    milestone: { ar: 'المخطط التنفيذي وبطاقات التكلفة وDoA معتمدة 100%', en: 'Executive Blueprint, Cost Cards & DoA Approved 100%' },
  },
  {
    week: 2,
    badge: { ar: 'الأسبوع الثاني', en: 'Week 2' },
    title: { ar: 'بناء الشاشات الثمانية وتفعيل محرك التكلفة والتنبيهات', en: 'Building the 8 Screens, Auto-Costing & Live Alerts' },
    subtitle: { ar: 'تشغيل الأنظمة المترابطة واختبارها بأرقام المصنع الفعلية', en: 'Connected operational build verified with real plant data' },
    deliverables: [
      { ar: 'بناء الشاشات الثمانية وتفعيل محرك التكلفة التلقائي للخطوط الخمسة لحساب تكلفة الوحدة وهوامش الربح لحظياً.', en: 'Build all 8 screens and activate the automatic 5-line costing engine for live unit cost and margin calculation.' },
      { ar: 'تفعيل تنبيهات سلسلة تبريد الموتزاريلا (2°م–4°م) وقفل صرف الدفعات الأقرب صلاحية والمطابقة الثلاثية للمدفوعات.', en: 'Activate Mozzarella cold-chain alerts (2°C–4°C), FEFO batch locks, and 3-Way Match vendor payment gates.' },
      { ar: 'اختبار النظام بالكامل بأرقام فعلية من خطوط الإنتاج والفواتير لضمان مطابقة الأرصدة والاعتمادات 100%.', en: 'Validate the full system using real production & invoice numbers to verify 100% accounting and approval accuracy.' },
    ],
    focusRole: { ar: 'الإنتاج + المخزن + المشتريات + الجودة', en: 'Production + Warehouse + Purchasing + QC' },
    milestone: { ar: 'الشاشات الثمانية ومحرك التكلفة والتنبيهات مختبرة بأرقام فعلية', en: '8 Screens, Cost Engine & Alerts Validated Live' },
  },
  {
    week: 3,
    badge: { ar: 'الأسبوع الثالث', en: 'Week 3' },
    title: { ar: 'التشغيل الحي بالمصنع وحزمة التدريب العملي السريع', en: 'Live Factory Go-Live & Fast Practical Training Pack' },
    subtitle: { ar: 'تشغيل فعلي لكامل الإدارات دون تعطيل دقيقة من الإنتاج', en: 'Full plant rollout across all teams with zero downtime' },
    deliverables: [
      { ar: 'التشغيل الحي بالمصنع عبر الشاشات الثمانية بالتوازي مع خطوط الإنتاج الخمسة دون تعطيل دقيقة واحدة.', en: 'Live factory Go-Live across all 8 screens alongside active production lines with zero downtime.' },
      { ar: 'تقديم حزمة التدريب العملي السريع: جلسة مركّزة للمحاسب، دليل مصوّر من صفحة واحدة لكل محطة، و3 فيديوهات قصيرة للفريق.', en: 'Deliver the Fast Practical Training Pack: focused accountant session, 1-page visual station guides, and 3 short staff videos.' },
      { ar: 'مرافقة ميدانية في صالة الإنتاج والمستودع خلال الإطلاق لضمان إتقان الإدخال اليومي واعتماد التقارير في موعدها.', en: 'Hands-on floor and warehouse launch support to guarantee confident daily execution and on-time reporting.' },
    ],
    focusRole: { ar: 'فريق المصنع بالكامل (11 موظفاً) والمحاسب', en: 'Complete 11-Staff Team & Accountant' },
    milestone: { ar: 'التشغيل الحي الكامل واستقرار الحوكمة اليومية', en: 'Live Operations & Sustained Daily Discipline' },
  },
];

// Compatibility alias
export const TIMELINE_WEEKS = LAUNCH_WEEKS;
