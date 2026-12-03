import type { ReactNode } from 'react';
import {
  Users,
  Warehouse,
  ShoppingCart,
  Flame,
  Truck,
  Calculator,
  Crown,
  Briefcase,
  FileSpreadsheet,
  Puzzle,
  Lock,
  Cpu,
  Clock,
  ExternalLink,
  Radio,
} from 'lucide-react';
import { Lang } from '../data/ofiData';
import { Theme } from './Header';

export type DepartmentKey =
  | 'owners'
  | 'accounting'
  | 'purchasing'
  | 'sales'
  | 'production'
  | 'inventory'
  | 'qc'
  | 'hr';

interface DailyWorkflowProps {
  lang: Lang;
  theme?: Theme;
  onNavigateToDepartment?: (dept: DepartmentKey) => void;
}

interface StopCard {
  stopNum: string;
  time: string;
  title: ReactNode;
  deptKey: DepartmentKey;
  deptLabel: string;
  icon: typeof Users;
  staffInput: string;
  autoAction: string;
  governance: ReactNode;
}

export function DailyWorkflow({ lang, theme = 'dark', onNavigateToDepartment }: DailyWorkflowProps) {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';

  const handleViewScreen = (deptKey: DepartmentKey) => {
    if (onNavigateToDepartment) {
      onNavigateToDepartment(deptKey);
    } else {
      const el = document.getElementById('simulator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // WAVE 1: Morning Parallel Wave (8:00 AM – 10:00 AM)
  const wave1Stops: StopCard[] = [
    {
      stopNum: '01',
      time: isAr ? '8:00 ص – 10:00 ص' : '8:00 AM – 10:00 AM',
      title: isAr ? 'الموارد البشرية والبصمة' : 'HR, Attendance & Visas',
      deptKey: 'hr',
      deptLabel: isAr ? 'شاشة الموارد البشرية' : 'HR Screen',
      icon: Users,
      staffInput: isAr
        ? 'تسجيل حضور وإجازات فريق الـ 11 موظفاً وتحديث تواريخ الإقامات وبطاقات الصحة.'
        : 'Log daily attendance/leaves for 11 staff & maintain Oman visa/health-card dates.',
      autoAction: isAr
        ? 'تنبيهات استباقية قبل 30 يوماً من انتهاء الإقامات والبطاقات الصحية وتجهيز مسيّر حماية الأجور (WPS).'
        : 'Triggers 30-day alerts before visa/health-card expiry & prepares WPS payroll.',
      governance: isAr
        ? 'قفل WPS: اعتماد إلزامي من المدير العام قبل أي تحويل بنكي للرواتب أو الحوافز.'
        : 'WPS Lock: Mandatory GM sign-off prior to bank payroll & bonus release.',
    },
    {
      stopNum: '02',
      time: isAr ? '8:00 ص – 10:00 ص' : '8:00 AM – 10:00 AM',
      title: isAr ? 'المخزون وسلسلة التبريد' : 'Warehouse & Cold Chain',
      deptKey: 'inventory',
      deptLabel: isAr ? 'شاشة المخزون والتبريد' : 'Warehouse Screen',
      icon: Warehouse,
      staffInput: isAr
        ? 'صرف خامات التشغيلات للخطوط بالدفعة (Batch) وتسجيل حرارة ثلاجة جبنة الموتزاريلا.'
        : 'Issue batch materials to lines & log Mozzarella cold-room temperature (2°C–4°C).',
      autoAction: isAr
        ? 'تطبيق الأسبق صلاحية (FEFO) وإطلاق إنذار فوري عند خروج حرارة الموتزاريلا عن (2°م–4°م).'
        : 'Enforces FEFO stock deduction & triggers instant alarm outside 2°C–4°C range.',
      governance: isAr
        ? 'قفل FEFO والصلاحيات: يُمنع صرف الدفعة الأحدث قبل الأقدم وتُحجب أسعار الشراء.'
        : 'FEFO Lock: Blocks newer batches before expiring stock; pricing strictly hidden.',
    },
    {
      stopNum: '03',
      time: isAr ? '8:00 ص – 10:00 ص' : '8:00 AM – 10:00 AM',
      title: isAr ? 'المشتريات والموردين' : 'Purchasing & Suppliers',
      deptKey: 'purchasing',
      deptLabel: isAr ? 'شاشة المشتريات والموردين' : 'Purchasing Screen',
      icon: ShoppingCart,
      staffInput: isAr
        ? 'رفع طلبات شراء الخامات ومواد التعبئة ومقارنة 3 عروض أسعار من الموردين المعتمدين.'
        : 'Submit material PRs with quantity & compare 3 approved supplier quotes (RFQ).',
      autoAction: isAr
        ? 'توجيه آلي لبوابة الملاك على الهاتف فور تجاوز قيمة طلب الشراء سقف 1,000 ر.ع.'
        : 'Auto-routes any Purchase Request > 1,000 OMR directly to Owners mobile approval.',
      governance: isAr
        ? 'بوابة DoA Gate: لا يصدر أمر شراء رسمي فوق 1,000 ر.ع. إلا باعتماد رقمي موثق.'
        : 'DoA Gate: Prevents direct PO issuance > 1,000 OMR without digital sign-off.',
    },
  ];

  // WAVE 2: Peak Operations Parallel Wave (10:00 AM – 3:30 PM)
  const wave2Stops: StopCard[] = [
    {
      stopNum: '04',
      time: isAr ? '10:00 ص – 3:30 ع' : '10:00 AM – 3:30 PM',
      title: isAr ? 'الإنتاج وضبط الهالك' : 'Production & Yield Control',
      deptKey: 'production',
      deptLabel: isAr ? 'شاشة خطوط الإنتاج الخمسة' : 'Production Screen',
      icon: Flame,
      staffInput: isAr
        ? 'إدخال أوامر التشغيل اليومية والإنتاج الفعلي التام عبر خطوط الإنتاج الخمسة.'
        : 'Enter daily Job Orders & finished output qty across all 5 production lines.',
      autoAction: isAr
        ? 'حساب فوري لنسبة الهالك مقارنة بالكمية المنصرفة من المخزن وإنذار أحمر إذا تجاوز 1.5%.'
        : 'Computes real scrap % vs. warehouse issue & fires red alert to Owners if > 1.5%.',
      governance: isAr
        ? 'قفل الهالك والـ BOM: يتطلب توثيق سبب فني لتجاوز 1.5% مع حجب هوامش الربح.'
        : 'Yield Lock: Requires technical note if scrap > 1.5%; cost margins hidden.',
    },
    {
      stopNum: '05',
      time: isAr ? '10:00 ص – 3:30 ع' : '10:00 AM – 3:30 PM',
      title: isAr ? 'المبيعات والعملاء (B2B)' : 'B2B CRM & Sales Orders',
      deptKey: 'sales',
      deptLabel: isAr ? 'شاشة المبيعات والائتمان' : 'Sales/CRM Screen',
      icon: Briefcase,
      staffInput: isAr
        ? 'إنشاء أوامر البيع لسلاسل الهايبرماركت والموزعين ومتابعة عينات التذوق (Sample Box).'
        : 'Create hypermarket/distributor sales orders & track B2B tasting samples.',
      autoAction: isAr
        ? 'فحص لحظي لرصيد العميل وسقفه الائتماني وأعمار الفواتير المتأخرة قبل اعتماد الطلبية.'
        : 'Checks credit limit exposure & invoice aging automatically prior to confirmation.',
      governance: isAr
        ? 'قفل الائتمان التلقائي: إيقاف فوري لأي عميل متأخر أو متجاوز للسقف حتى استثناء الإدارة.'
        : 'Credit Gate: Auto-blocks overdue or over-limit accounts pending management waiver.',
    },
    {
      stopNum: '06',
      time: isAr ? '10:00 ص – 3:30 ع' : '10:00 AM – 3:30 PM',
      title: isAr ? 'الجودة والتسليم (QC & POD)' : 'QC & Delivery (POD)',
      deptKey: 'qc',
      deptLabel: isAr ? 'شاشة الجودة والتسليم' : 'QC & Delivery Screen',
      icon: Truck,
      staffInput: isAr
        ? 'إتمام قائمة فحص ما قبل الشحن ورفع السائق لصورة الفاتورة الموقعة عند المتجر (POD).'
        : 'Complete 4-point Pre-Dispatch QC & upload driver signed store POD photo.',
      autoAction: isAr
        ? 'ختم الشحنة بإحداثيات الـ GPS والوقت الفعلي ومزامنة الاستلام مع حساب العميل فوراً.'
        : 'Stamps POD with GPS & timestamp and syncs delivery confirmation to customer ledger.',
      governance: isAr
        ? 'قفل الجودة: زر إصدار إذن الشحن يظل مقفلاً تماماً حتى اعتماد كافة بنود الفحص.'
        : 'QC Lock: Dispatch Note button remains disabled until all 4 QC checks are ticked.',
    },
  ];

  // WAVE 3: Daily Financial Close (3:30 PM – 5:00 PM)
  const wave3Stop: StopCard = {
    stopNum: '07',
    time: isAr ? '3:30 ع – 5:00 م' : '3:30 PM – 5:00 PM',
    title: isAr ? (
      <>
        <span>المالية والحسابات — الإغلاق اليومي</span>{' '}
        <span className="block sm:inline text-center font-extrabold mt-1 sm:mt-0">(صفر إكسيل)</span>
      </>
    ) : (
      'Finance & Accounting — Daily Close (Zero Excel)'
    ),
    deptKey: 'accounting',
    deptLabel: isAr ? 'شاشة المالية والتكاليف' : 'Finance Screen',
    icon: Calculator,
    staffInput: isAr
      ? 'تسجيل حركة النقدية اليومية (Cash In/Out) ومطابقة الفواتير الضريبية مع أوامر الشراء والاستلام.'
      : 'Log daily Cash In/Out & verify supplier tax invoices against approved PO and GRN.',
    autoAction: isAr
      ? 'تحديث آلي لتكلفة 5 خطوط إنتاج (خامات + تغليف + هالك + مصاريف) وإصدار ملخص الأرباح والخسائر اليومي مباشرة للوحة الملاك الساعة 5:00 م.'
      : 'Calculates real unit cost & margin across 5 production lines and feeds daily Operational P&L directly to Owners at 5:00 PM.',
    governance: isAr ? (
      <>
        قفل المطابقة الثلاثية (<span dir="ltr" className="inline-block">3-Way Match</span>): حظر تام لصرف أي مبلغ لمورد دون تطابق PO + GRN + الفاتورة.
      </>
    ) : (
      '3-Way Match Lock: Zero supplier payment disbursement without exact PO + GRN + Invoice match.'
    ),
  };

  const renderStopCard = (step: StopCard, isFullWidth = false) => {
    const Icon = step.icon;
    return (
      <div
        key={step.stopNum}
        className={`rounded-xl p-6 border flex flex-col justify-between ${
          isDark
            ? 'bg-[#00203F]/75 border-white/10 shadow-lg hover:border-[#36ECDE]/40 text-white'
            : 'bg-white border-[#E6E9EC] shadow-sm hover:border-[#00203F]/30 text-[#2F2F2F]'
        }`}
      >
        <div>
          {/* Card Header */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b ${
              isDark ? 'border-white/10' : 'border-[#E6E9EC]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono-numbers text-xs font-black px-2.5 py-1 rounded-md bg-[#00203F] text-[#36ECDE] border border-[#36ECDE]/40">
                {isAr ? `محطة ${step.stopNum}` : `STOP ${step.stopNum}`}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold font-mono-numbers ${
                  isDark ? 'bg-[#36ECDE] text-[#00203F]' : 'bg-[#E6E9EC] text-[#00203F]'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>{step.time}</span>
              </span>
            </div>

            <div
              className={`p-2 rounded-lg ${
                isDark ? 'bg-white/10 text-[#36ECDE]' : 'bg-[#E6E9EC] text-[#00203F]'
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>
          </div>

          <h3
            className={`text-lg font-bold mb-4 font-arabic-heading leading-snug ${
              isFullWidth ? 'text-center sm:text-start' : ''
            } ${isDark ? 'text-white' : 'text-[#00203F]'}`}
          >
            {step.title}
          </h3>

          {/* 3 Micro-Rows */}
          <div className={isFullWidth ? 'grid grid-cols-1 md:grid-cols-3 gap-3 mb-5' : 'space-y-3 mb-5'}>
            <div
              className={`p-3 rounded-lg border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Users className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`} />
                <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                  {isAr ? '١. إدخال الموظف:' : '1. Staff Input:'}
                </span>
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                {step.staffInput}
              </p>
            </div>

            <div
              className={`p-3 rounded-lg border ${
                isDark ? 'bg-[#36ECDE]/10 border-[#36ECDE]/30' : 'bg-[#CCFBF1]/70 border-[#0F766E]/25'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Cpu className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`} />
                <span className={`text-xs font-bold ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
                  {isAr ? '٢. حسبة OmniOS الآلية:' : '2. OmniOS Auto-Action:'}
                </span>
              </div>
              <p className={`text-xs leading-relaxed font-medium ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {step.autoAction}
              </p>
            </div>

            <div
              className={`p-3 rounded-lg border ${
                isDark ? 'bg-amber-500/10 border-amber-500/30' : 'bg-[#FEF3C7] border-amber-400/50'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Lock className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400' : 'text-[#92400E]'}`} />
                <span className={`text-xs font-bold ${isDark ? 'text-amber-300' : 'text-[#92400E]'}`}>
                  {isAr ? '٣. قفل الحوكمة:' : '3. Governance Control:'}
                </span>
              </div>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-amber-200/90' : 'text-[#92400E]'}`}>
                {step.governance}
              </p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className={`pt-3 border-t flex items-center justify-between ${
            isDark ? 'border-white/10' : 'border-[#E6E9EC]'
          }`}
        >
          <span className={`text-[11px] font-bold ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
            {step.deptLabel}
          </span>

          <button
            onClick={() => handleViewScreen(step.deptKey)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors duration-100 cursor-pointer shadow-sm active:scale-95 ${
              isDark
                ? 'bg-[#36ECDE] text-[#00203F] hover:bg-[#25d8cb]'
                : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
            }`}
          >
            <span>{isAr ? 'معاينة الشاشة' : 'View Screen'}</span>
            <ExternalLink className={`w-3 h-3 ${isDark ? 'text-[#00203F]' : 'text-white'}`} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="workflow"
      className={`relative py-16 sm:py-24 border-b ${
        isDark ? 'bg-[#1A1D21] border-white/10 text-white' : 'bg-[#E6E9EC]/40 border-[#E6E9EC] text-[#2F2F2F]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-bold mb-3 shadow-sm border border-[#36ECDE]/30">
            <Radio className="w-3.5 h-3.5 text-[#36ECDE]" />
            <span>
              {isAr
                ? '8 إدارات = 8 محطات = 8 شاشات حية (٨:٠٠ ص – ٥:٠٠ م)'
                : '8 Departments = 8 Stops = 8 Live Screens (8:00 AM – 5:00 PM)'}
            </span>
          </div>
          
          <h2
            className={`text-2xl sm:text-4xl font-extrabold leading-tight mb-4 font-arabic-heading text-balance ${
              isDark ? 'text-white' : 'text-[#00203F]'
            }`}
          >
            {isAr ? (
              <>
                نموذج العمل المتوازي داخل المصنع: 8 محطات محكومة{' '}
                <span className="whitespace-nowrap inline-block">من 8:00 ص حتى 5:00 م</span>
              </>
            ) : (
              'Parallel Factory Workday: 8 Governed Stops from 8:00 AM to 5:00 PM'
            )}
          </h2>
          
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
            {isAr
              ? 'تعمل منظومة OmniOS بنظام التشغيل المتوازي عبر 8 إدارات متكاملة: 7 إدارات تشغيلية مترابطة، إضافة إلى الإدارة الثامنة (الملاك والمدير العام) للإشراف والاعتماد اللحظي.'
              : 'OmniOS operates in parallel across 8 integrated departments: 7 interconnected operational departments plus Department 8 (Owners & General Management) for real-time oversight and approvals.'}
          </p>
        </div>

        {/* ========================================================= */}
        {/* WAVE 1 — MORNING PARALLEL WAVE (8:00 AM – 10:00 AM)       */}
        {/* ========================================================= */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg bg-[#00203F] text-[#36ECDE] text-xs font-extrabold border border-[#36ECDE]/30">
                {isAr ? 'الموجة ١ · بداية اليوم بالتوازي' : 'WAVE 1 · MORNING PARALLEL WAVE'}
              </span>
              <span className={`text-sm font-bold font-mono-numbers ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {isAr ? '8:00 ص – 10:00 ص' : '8:00 AM – 10:00 AM'}
              </span>
            </div>
            <span className={`text-xs font-semibold ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
              {isAr ? 'تعمل المحطات الثلاث معاً في نفس الوقت' : '3 Departments Operating Simultaneously'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {wave1Stops.map((s) => renderStopCard(s, false))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* WAVE 2 — PEAK OPERATIONS PARALLEL WAVE (10:00 AM–3:30 PM) */}
        {/* ========================================================= */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg bg-[#00203F] text-[#36ECDE] text-xs font-extrabold border border-[#36ECDE]/30">
                {isAr ? 'الموجة ٢ · ذروة التشغيل بالتوازي' : 'WAVE 2 · PEAK OPERATIONS PARALLEL WAVE'}
              </span>
              <span className={`text-sm font-bold font-mono-numbers ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {isAr ? '10:00 ص – 3:30 ع' : '10:00 AM – 3:30 PM'}
              </span>
            </div>
            <span className={`text-xs font-semibold ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
              {isAr ? 'تشغيل الإنتاج والبيع والجودة بالتزامن' : 'Production, Sales & QC Synced in Parallel'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {wave2Stops.map((s) => renderStopCard(s, false))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* WAVE 3 — DAILY FINANCIAL CLOSE (3:30 PM – 5:00 PM)        */}
        {/* ========================================================= */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg bg-[#00203F] text-[#36ECDE] text-xs font-extrabold border border-[#36ECDE]/30">
                {isAr ? 'الموجة ٣ · الإغلاق المالي اليومي' : 'WAVE 3 · DAILY FINANCIAL CLOSE'}
              </span>
              <span className={`text-sm font-bold font-mono-numbers ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {isAr ? '3:30 ع – 5:00 م' : '3:30 PM – 5:00 PM'}
              </span>
            </div>
            <span className={`text-xs font-semibold ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
              {isAr ? 'تغذي ملخص الملاك التنفيذي تلقائياً الساعة 5:00 م' : 'Feeds Straight Into Owners 5:00 PM Summary'}
            </span>
          </div>
          {renderStopCard(wave3Stop, true)}
        </div>

        {/* ========================================================= */}
        {/* STOP 08 — BOTTOM CULMINATION (OWNERS & GM OVERSIGHT)      */}
        {/* ========================================================= */}
        <div className="mb-12 rounded-2xl bg-[#00203F] border-2 border-[#36ECDE]/60 text-white p-6 sm:p-7 shadow-[0_0_25px_rgba(54,236,222,0.18)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-numbers text-xs font-black px-3 py-1 rounded-md bg-[#36ECDE] text-[#00203F]">
                  {isAr ? 'المحطة 08 · الملاك والمدير العام' : 'STOP 08 · OWNERS & GM'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#36ECDE] bg-white/10 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{isAr ? 'الإشراف اللحظي وإغلاق اليوم (8:00 ص – 5:00 م مستمر)' : 'Live Oversight & Daily Close (8:00 AM – 5:00 PM Continuous)'}</span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#36ECDE]/15 border border-[#36ECDE]/40 text-[#36ECDE] shrink-0">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white font-arabic-heading">
                    {isAr
                      ? 'الملاك والمدير العام — الإشراف اللحظي وإغلاق اليوم على الهاتف'
                      : 'Owners & General Management — Live Oversight & End-of-Day Close'}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed mt-1">
                    {isAr
                      ? 'تجتمع نتائج المحطات السبع لحظياً في لوحة الملاك والمدير العام على الهاتف (حتى من خارج المصنع)، لاستقبال التنبيهات الفورية واعتماد المشتريات (> 1,000 ر.ع.) وكشوف الرواتب واستثناءات الائتمان وإغلاق اليوم.'
                      : 'Outputs from all 7 departments converge live in the Owners & GM mobile screen (even offsite) to receive instant alerts, approve > 1,000 OMR POs, WPS payroll, and credit waivers, and close the workday.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <button
                onClick={() => handleViewScreen('owners')}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-[#36ECDE] text-[#00203F] hover:bg-[#25d8cb] transition-colors duration-100 cursor-pointer shadow-md"
              >
                <span>{isAr ? 'معاينة شاشة الملاك والرادار الحي' : 'View Owners & Live Radar Screen'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2-Item Note: Excel Import & Modular Flexibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div
            className={`rounded-xl p-4 sm:p-5 border shadow-sm flex items-start gap-3.5 ${
              isDark ? 'bg-[#00203F]/60 border-white/10 text-white' : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
            }`}
          >
            <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 shrink-0 mt-0.5">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h4 className={`text-sm font-bold mb-1 font-arabic-heading ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {isAr ? 'استيراد فوري لبيانات Excel و CSV السابقة' : '1-Click Excel & CSV Data Import'}
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                {isAr
                  ? 'لا حاجة للبدء من الصفر؛ يستورد OmniOS أرصدة المخازن السابقة، قوائم العملاء والموردين، ومعادلات التكاليف في دقائق معدودة.'
                  : 'Zero manual re-entry: OmniOS migrates previous stock balances, customer/vendor ledgers, and BOM recipes seamlessly in minutes.'}
              </p>
            </div>
          </div>

          <div
            className={`rounded-xl p-4 sm:p-5 border shadow-sm flex items-start gap-3.5 ${
              isDark ? 'bg-[#00203F]/60 border-white/10 text-white' : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
            }`}
          >
            <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 shrink-0 mt-0.5">
              <Puzzle className="w-5 h-5" />
            </div>
            <div>
              <h4 className={`text-sm font-bold mb-1 font-arabic-heading ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
                {isAr ? 'مرونة تشغيلية معيارية (Modular Design)' : 'Modular & Flexible Architecture'}
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                {isAr
                  ? 'يمكن تفعيل أي وحدة من الوحدات الثماني وتوسيعها وفق أولويات المصنع دون أي تعقيد أو تعطيل للعمليات القائمة.'
                  : 'Activate any of the 8 modules progressively according to plant priorities with zero operational disruption.'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
