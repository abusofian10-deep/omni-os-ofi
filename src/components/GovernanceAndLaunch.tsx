import { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Calendar, 
  Video, 
  FileText, 
  Users, 
  ArrowRight, 
  ArrowLeft,
  Sparkles,
  Layers,
  ChevronDown,
  ChevronUp,
  Wrench,
  ClipboardCheck
} from 'lucide-react';
import { Lang, GOVERNANCE_GATES, LAUNCH_WEEKS } from '../data/ofiData';
import { Theme } from './Header';

interface GovernanceAndLaunchProps {
  lang: Lang;
  theme?: Theme;
}

export function GovernanceAndLaunch({ lang, theme = 'dark' }: GovernanceAndLaunchProps) {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const [expandedGate, setExpandedGate] = useState<number>(1);
  const [activeWeek, setActiveWeek] = useState<number>(1);

  const toggleGate = (id: number) => {
    setExpandedGate((prev) => (prev === id ? 0 : id));
  };

  return (
    <>
      {/* ========================================================= */}
      {/* SECTION 4: #governance — 4 CORE DIGITAL GOVERNANCE GATES  */}
      {/* ========================================================= */}
      <section
        id="governance"
        className={`py-16 sm:py-24 border-b relative ${
          isDark ? 'bg-[#1A1D21] border-white/10 text-white' : 'bg-[#E6E9EC]/30 border-[#E6E9EC] text-[#2F2F2F]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* PART 1: 6 ACTIVE DIGITAL GOVERNANCE GATES                 */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 shadow-sm border ${
              isDark
                ? 'bg-[#00203F] text-[#36ECDE] border-white/10 shadow-[0_0_12px_rgba(54,236,222,0.15)]'
                : 'bg-[#00203F] text-[#36ECDE] border-[#00203F]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#36ECDE]" />
            <span>{isAr ? 'البوابات النشطة في الإدارات الثماني' : '6 Active Governance Gates Across 8 Screens'}</span>
          </div>
          
          <h2
            className={`text-2xl sm:text-4xl font-extrabold leading-tight mb-4 font-arabic-heading ${
              isDark ? 'text-white' : 'text-[#00203F]'
            }`}
          >
            {isAr
              ? 'بوابات الحوكمة الست: أقفال رقمية تمنع تسريب التكاليف'
              : 'The 6 Active Digital Governance Gates: Hard-Stop Leakage Locks'}
          </h2>
          
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
            }`}
          >
            {isAr
              ? 'تعمل منظومة OmniOS عبر 6 بوابات حوكمة فعّالة ومترابطة تغطي كامل الشاشات الثماني وتمنع التجاوز المالي أو التشغيلي لحظياً.'
              : 'OmniOS enforces 6 interconnected active governance gates across all 8 screens, preventing financial or operational leakage in real time.'}
          </p>
        </div>

        {/* 6 Gates Grid (1-Col Mobile, 2-Cols Tablet, 3-Cols Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 sm:mb-20">
          {GOVERNANCE_GATES.map((gate) => {
            const isExpanded = expandedGate === gate.id;
            return (
              <div
                key={gate.id}
                className={`rounded-xl border overflow-hidden shadow-sm ${
                  isExpanded
                    ? isDark
                      ? 'bg-[#00203F] border-[#36ECDE]/60 ring-2 ring-[#36ECDE]/20 text-white shadow-xl'
                      : 'bg-white border-[#00203F] ring-2 ring-[#00203F]/20 text-[#2F2F2F]'
                    : isDark
                    ? 'bg-[#00203F]/60 border-white/10 hover:border-white/20 text-white'
                    : 'bg-white border-[#E6E9EC] hover:border-[#00203F]/30 text-[#2F2F2F]'
                }`}
              >
                {/* Gate Card Header */}
                <div
                  onClick={() => toggleGate(gate.id)}
                  className="p-5 sm:p-6 cursor-pointer flex items-start justify-between gap-4 select-none"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`font-mono-numbers text-xl sm:text-2xl font-black px-2.5 py-1 rounded-lg border shadow-xs ${
                        isDark
                          ? 'bg-[#36ECDE] text-[#00203F] border-[#36ECDE]'
                          : 'bg-[#00203F] text-[#36ECDE] border-[#00203F]'
                      }`}
                    >
                      {gate.number}
                    </span>
                    <div>
                      <h3
                        className={`text-base sm:text-lg font-bold mb-1 leading-snug font-arabic-heading ${
                          isDark ? 'text-white' : 'text-[#00203F]'
                        }`}
                      >
                        {gate.title[lang]}
                      </h3>
                      <p
                        className={`text-xs font-semibold ${
                          isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                        }`}
                      >
                        {gate.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`p-2 rounded-lg border shrink-0 ${
                      isDark
                        ? 'bg-white/10 border-white/10 text-white'
                        : 'bg-[#E6E9EC]/60 border-[#E6E9EC] text-[#00203F]'
                    }`}
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {/* Gate Summary Description */}
                <div className="px-5 sm:px-6 pb-4">
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
                    }`}
                  >
                    {gate.description[lang]}
                  </p>
                </div>

                {/* Tags Pill Bar */}
                <div className="px-5 sm:px-6 pb-4 flex flex-wrap gap-1.5">
                  {gate.tags.map((t, i) => (
                    <span
                      key={i}
                      className={`text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                        isDark
                          ? 'bg-white/10 text-[#36ECDE] border-white/10'
                          : 'bg-[#E6E9EC] text-[#00203F] border-[#E6E9EC]'
                      }`}
                    >
                      #{t[lang]}
                    </span>
                  ))}
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div
                    className={`px-5 sm:px-6 py-4 border-t text-xs sm:text-sm space-y-3 ${
                      isDark
                        ? 'bg-[#001529]/90 border-white/10 text-[#E6E9EC]'
                        : 'bg-slate-50 border-[#E6E9EC] text-[#2F2F2F]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Lock
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                        }`}
                      />
                      <div>
                        <strong
                          className={`block mb-0.5 font-bold ${
                            isDark ? 'text-white' : 'text-[#00203F]'
                          }`}
                        >
                          {isAr ? 'الآلية البرمجية المقفلة:' : 'Enforced Digital Mechanism:'}
                        </strong>
                        <span className="leading-relaxed">
                          {isAr
                            ? 'معادلة آلية تمنع تجاوز النظام أو الحفظ اليدوي؛ يتم إشعار المسؤولين المعنيين فورياً على الهاتف لاعتماد الاستثناء أو رفضه.'
                            : 'Automated digital lock preventing manual bypass; designated decision makers receive instant mobile alerts to review or reject.'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: #launch — LAUNCH PLAN, SUPPORT & SCALABILITY   */}
      {/* ========================================================= */}
      <section
        id="launch"
        className={`py-16 sm:py-24 border-b relative ${
          isDark ? 'bg-[#001529] border-white/10 text-white' : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 shadow-sm border ${
              isDark
                ? 'bg-[#00203F] text-[#36ECDE] border-white/10 shadow-[0_0_12px_rgba(54,236,222,0.15)]'
                : 'bg-[#00203F] text-[#36ECDE] border-[#00203F]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-[#36ECDE]" />
            <span>{isAr ? 'خطة التنفيذ والإطلاق الميداني' : '3-Week Turnkey Implementation'}</span>
          </div>
          
          <h2
            className={`text-2xl sm:text-4xl font-extrabold leading-tight mb-4 font-arabic-heading ${
              isDark ? 'text-white' : 'text-[#00203F]'
            }`}
          >
            {isAr
              ? 'خطة إطلاق OmniOS خلال ٣ أسابيع وتدريب المصنع'
              : '3-Week Turnkey Launch & Zero-Friction Factory Training'}
          </h2>
          
          <p
            className={`text-sm sm:text-base leading-relaxed mb-4 ${
              isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
            }`}
          >
            {isAr
              ? 'خطة تنفيذ عملية خلال 3 أسابيع تنتهي بالتشغيل الحي الكامل في أرض المصنع بالرسيل، دون تعطيل دقيقة واحدة من الإنتاج.'
              : 'Practical 3-week rollout culminating in live on-ground operations in Al Rusayl, with zero plant downtime.'}
          </p>

          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-extrabold ${
              isDark
                ? 'bg-[#36ECDE]/15 border-[#36ECDE]/50 text-[#36ECDE]'
                : 'bg-[#00203F]/5 border-[#00203F]/30 text-[#00203F]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? 'يبدأ الأسبوع الأول مباشرةً فور اعتماد الاتفاق والبدء في التنفيذ'
                : 'Week 1 begins immediately upon agreement sign-off'}
            </span>
          </div>
        </div>

        {/* 3-Week Interactive Timeline Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {LAUNCH_WEEKS.map((item) => {
            const isSelected = activeWeek === item.week;
            return (
              <div
                key={item.week}
                onClick={() => setActiveWeek(item.week)}
                className={`cursor-pointer rounded-xl p-6 sm:p-7 border flex flex-col justify-between ${
                  isSelected
                    ? isDark
                      ? 'bg-[#00203F] border-[#36ECDE] shadow-[0_0_18px_rgba(54,236,222,0.25)] ring-2 ring-[#36ECDE]/30 -translate-y-0.5 text-white'
                      : 'bg-white border-[#00203F] shadow-md ring-2 ring-[#00203F]/20 -translate-y-0.5 text-[#2F2F2F]'
                    : isDark
                    ? 'bg-[#00203F]/60 border-white/10 hover:border-white/20 text-white shadow-md'
                    : 'bg-white border-[#E6E9EC] hover:border-[#00203F]/30 shadow-sm text-[#2F2F2F]'
                }`}
              >
                <div>
                  {/* Week Badge & Stage Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`font-mono-numbers text-xs font-extrabold px-3 py-1 rounded-full shadow-xs ${
                        isDark
                          ? 'bg-[#36ECDE] text-[#00203F]'
                          : 'bg-[#00203F] text-[#36ECDE]'
                      }`}
                    >
                      {item.badge[lang]}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isDark ? 'text-white/60' : 'text-slate-500'
                      }`}
                    >
                      {isAr ? `المرحلة ${item.week} من 3` : `Stage ${item.week} of 3`}
                    </span>
                  </div>

                  <h3
                    className={`text-base sm:text-lg font-bold mb-2 leading-snug font-arabic-heading ${
                      isDark ? 'text-white' : 'text-[#00203F]'
                    }`}
                  >
                    {item.title[lang]}
                  </h3>
                  <p
                    className={`text-xs mb-5 font-semibold ${
                      isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                    }`}
                  >
                    {item.subtitle[lang]}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-3 mb-6">
                    {item.deliverables.map((del, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                          isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                          }`}
                        />
                        <span>{del[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Meta */}
                <div
                  className={`pt-4 border-t space-y-2 text-xs ${
                    isDark ? 'border-white/10' : 'border-[#E6E9EC]'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between ${
                      isDark ? 'text-white/60' : 'text-slate-500'
                    }`}
                  >
                    <span>{isAr ? 'الفريق المعني:' : 'Focus Team:'}</span>
                    <span
                      className={`font-semibold ${
                        isDark ? 'text-white' : 'text-[#00203F]'
                      }`}
                    >
                      {item.focusRole[lang]}
                    </span>
                  </div>
                  <div
                    className={`flex items-center justify-between ${
                      isDark ? 'text-white/60' : 'text-slate-500'
                    }`}
                  >
                    <span>{isAr ? 'الإنجاز الحاسم:' : 'Core Milestone:'}</span>
                    <span
                      className={`font-bold ${
                        isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                      }`}
                    >
                      {item.milestone[lang]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fast Practical Training Pack */}
        <div
          className={`p-6 sm:p-8 rounded-xl border shadow-sm mb-16 ${
            isDark
              ? 'bg-[#00203F]/60 border-white/10 text-white'
              : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
          }`}
        >
          <div className="max-w-3xl mb-6">
            <span
              className={`text-xs font-bold uppercase block mb-1 ${
                isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
              }`}
            >
              {isAr ? 'التدريب والتشغيل الميداني السلس' : 'Fast Zero-Friction Training'}
            </span>
            <h3
              className={`text-lg sm:text-xl font-bold mb-2 font-arabic-heading ${
                isDark ? 'text-white' : 'text-[#00203F]'
              }`}
            >
              {isAr
                ? 'حزمة التدريب العملي السريع (جلسة مركّزة للمحاسب + دليل مصوّر من صفحة واحدة + 3 فيديوهات قصيرة للفريق)'
                : 'Fast Practical Training Pack (1 focused accountant session + 1-page visual SOPs + 3 short staff videos)'}
            </h3>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
              }`}
            >
              {isAr
                ? 'لا محاضرات نظرية مملة؛ حزمة تدريب عملية مصممة لمصانع الأغذية تضمن إتقان الـ 11 موظفاً دون تعطيل سير الإنتاج.'
                : 'No tedious lectures; practical food-factory training engineered for your 11-staff team without interrupting active plant throughput.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-[#001529] border-white/10 text-white'
                  : 'bg-slate-50 border-[#E6E9EC] text-[#2F2F2F]'
              }`}
            >
              <div
                className={`flex items-center gap-2 mb-2 font-bold text-sm ${
                  isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>{isAr ? '١. جلسة مركّزة للمحاسب' : '1. Focused Accountant Session'}</span>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
                }`}
              >
                {isAr
                  ? 'تدريب عملي مباشر لمسؤول الحسابات على تسجيل القيود اليومية، المطابقة الثلاثية، واستيراد ملفات الإكسيل السابقة.'
                  : 'Direct hands-on training for the accountant on daily cash entries, 3-Way Match, and previous Excel import.'}
              </p>
            </div>

            <div
              className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-[#001529] border-white/10 text-white'
                  : 'bg-slate-50 border-[#E6E9EC] text-[#2F2F2F]'
              }`}
            >
              <div
                className={`flex items-center gap-2 mb-2 font-bold text-sm ${
                  isDark ? 'text-amber-400' : 'text-amber-700'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{isAr ? '٢. دليل مصوّر من صفحة واحدة' : '2. 1-Page Visual SOPs'}</span>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
                }`}
              >
                {isAr
                  ? 'بطاقات تشغيل مصوّرة وواضحة لكل محطة في صالة الإنتاج والمستودع والجودة لتسهيل التنفيذ اليومي.'
                  : 'Clean 1-page visual station guides placed directly in production, warehouse, and QC for effortless daily execution.'}
              </p>
            </div>

            <div
              className={`p-4 rounded-lg border ${
                isDark
                  ? 'bg-[#001529] border-white/10 text-white'
                  : 'bg-slate-50 border-[#E6E9EC] text-[#2F2F2F]'
              }`}
            >
              <div
                className={`flex items-center gap-2 mb-2 font-bold text-sm ${
                  isDark ? 'text-[#36ECDE]' : 'text-[#00203F]'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{isAr ? '٣. 3 فيديوهات قصيرة للفريق' : '3. 3 Short Staff Videos'}</span>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
                }`}
              >
                {isAr
                  ? 'ثلاثة مقاطع فيديو سريعة باللغة المناسبة لخطوات الإدخال اليومية مع مساندة ميدانية من فريق التنفيذ والدعم في Omni Turnkey.'
                  : 'Three quick training videos walking through daily inputs alongside on-ground guidance from the Omni Turnkey Execution & Support Team.'}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 2B: ONGOING SUPPORT, MAINTENANCE & GOVERNANCE         */}
        {/* ========================================================= */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span
              className={`text-xs font-bold uppercase block mb-1 ${
                isDark ? 'text-[#36ECDE]' : 'text-[#0B6B65]'
              }`}
            >
              {isAr ? 'الاستدامة والشراكة التشغيلية بعد الإطلاق' : 'Post-Launch Operational Partnership'}
            </span>
            <h3
              className={`text-xl sm:text-2xl font-extrabold font-arabic-heading ${
                isDark ? 'text-white' : 'text-[#00203F]'
              }`}
            >
              {isAr
                ? 'التزام Omni Turnkey المستمر: دعم فني وإشراف حوكمة دوري'
                : 'Ongoing Omni Turnkey Guarantee: Support & Governance Supervision'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Guarantee Card 1: Technical Support & Maintenance */}
            <div
              className={`rounded-xl p-6 sm:p-7 border shadow-sm flex flex-col justify-between ${
                isDark
                  ? 'bg-[#00203F]/70 border-white/10 text-white'
                  : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-[#36ECDE]/30 shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      className={`text-base sm:text-lg font-extrabold font-arabic-heading ${
                        isDark ? 'text-white' : 'text-[#00203F]'
                      }`}
                    >
                      {isAr ? '١. الدعم الفني والصيانة المستمرة' : '1. Ongoing Technical Support & Maintenance'}
                    </h4>
                    <p className={`text-[11px] font-semibold ${isDark ? 'text-[#36ECDE]' : 'text-[#0B6B65]'}`}>
                      {isAr ? 'بنية تقنية مؤمّنة واستقرار تشغيلي على مدار الساعة' : '24/7 Secured Infrastructure & Continuous Reliability'}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 mb-5">
                  {[
                    {
                      titleAr: 'استضافة سحابية آمنة 24/7:',
                      descAr: 'تشغيل مستقر على بنية سحابية موثوقة بحماية كاملة لبيانات المصنع.',
                      titleEn: '24/7 Secure Cloud Hosting:',
                      descEn: 'Reliable cloud uptime with full encryption and protection for all factory records.',
                    },
                    {
                      titleAr: 'نسخ احتياطي يومي تلقائي:',
                      descAr: 'حفظ يومي مؤتمت لكافة الفواتير والقيود وبيانات الإنتاج مع إمكانية الاسترجاع الفوري.',
                      titleEn: 'Automatic Daily Backups:',
                      descEn: 'Automated daily snapshots of all invoices, ledger entries, and production logs with instant recovery.',
                    },
                    {
                      titleAr: 'إدارة الصلاحيات وأمان البيانات:',
                      descAr: 'مراجعة دورية لحسابات الموظفين وسجلات الدخول وحماية سرية الأسعار وهوامش الربح.',
                      titleEn: 'Permissions & Data Security:',
                      descEn: 'Periodic user permission & audit-log reviews safeguarding pricing and profit margins.',
                    },
                    {
                      titleAr: 'إصلاح فوري للأعطال ودعم تقني مباشر:',
                      descAr: 'استجابة سريعة لأي ملاحظة تشغيلية لضمان عدم توقف العمل دقيقة واحدة.',
                      titleEn: 'Rapid Technical Support & Fixes:',
                      descEn: 'Immediate response to any operational ticket so factory operations never pause.',
                    },
                    {
                      titleAr: 'تعديلات وتطويرات مرنة:',
                      descAr: 'إضافة تقارير جديدة، تعديل خانات، أو مواءمة أي إجراء مستجد مع توسّع المصنع.',
                      titleEn: 'Flexible Enhancements & Upgrades:',
                      descEn: 'Add new custom reports, adjust fields, or adapt workflows smoothly as the plant expands.',
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#36ECDE]' : 'text-[#0B6B65]'
                        }`}
                      />
                      <span className={isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}>
                        <strong className={isDark ? 'text-white' : 'text-[#00203F]'}>
                          {isAr ? item.titleAr : item.titleEn}{' '}
                        </strong>
                        {isAr ? item.descAr : item.descEn}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`pt-3 border-t flex flex-wrap gap-2 text-[11px] font-semibold ${
                  isDark ? 'border-white/10 text-[#36ECDE]' : 'border-[#E6E9EC] text-[#00203F]'
                }`}
              >
                <span className={`px-2.5 py-1 rounded ${isDark ? 'bg-white/10' : 'bg-[#E6E9EC]'}`}>
                  {isAr ? 'استضافة 24/7 + نسخ يومي تلقائي' : '24/7 Hosting + Daily Backups'}
                </span>
                <span className={`px-2.5 py-1 rounded ${isDark ? 'bg-white/10' : 'bg-[#E6E9EC]'}`}>
                  {isAr ? 'أمان الصلاحيات + تطوير مرن' : 'Security Governance + Agile Updates'}
                </span>
              </div>
            </div>

            {/* Guarantee Card 2: Ongoing Field Supervision by Omni Turnkey */}
            <div
              className={`rounded-xl p-6 sm:p-7 border shadow-sm flex flex-col justify-between ${
                isDark
                  ? 'bg-[#00203F]/70 border-white/10 text-white'
                  : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-[#36ECDE]/30 shrink-0">
                    <ClipboardCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4
                      className={`text-base sm:text-lg font-extrabold font-arabic-heading ${
                        isDark ? 'text-white' : 'text-[#00203F]'
                      }`}
                    >
                      {isAr ? '٢. الإشراف الميداني والمتابعة الدورية من Omni Turnkey' : '2. Ongoing Field Supervision by Omni Turnkey'}
                    </h4>
                    <p className={`text-[11px] font-semibold ${isDark ? 'text-[#36ECDE]' : 'text-[#0B6B65]'}`}>
                      {isAr ? 'متابعة تشغيلية بدوام جزئي ومراجعة شهرية للأداء والربحية' : 'Part-Time On-Ground Follow-up & Monthly Executive Reviews'}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 mb-5">
                  {[
                    {
                      titleAr: 'تواجد ميداني بدوام جزئي وزيارات منتظمة للمصنع:',
                      descAr: 'متابعة يومية وميدانية مع رؤساء الأقسام والمحاسب لضمان استمرارية التشغيل المنضبط.',
                      titleEn: 'Part-Time Presence & Regular Plant Visits:',
                      descEn: 'Daily coordination and regular on-site visits with department leads & accountant for disciplined continuity.',
                    },
                    {
                      titleAr: 'حوكمة الالتزام التشغيلي:',
                      descAr: 'التأكد المستمر من التزام الإدارات الثمانية بإدخال البيانات في مواعيدها وعدم العودة للإكسيل أو الورق.',
                      titleEn: 'Zero-Regression Compliance Governance:',
                      descEn: 'Continuous verification that all 8 departments submit live entries on schedule without slipping back to Excel or paper.',
                    },
                    {
                      titleAr: 'جلسة مراجعة تنفيذية شهرية مع الملاك والمدير العام:',
                      descAr: 'تحليل تقارير الهالك، تكلفة الخطوط الخمسة، هوامش الربح، وأعمار الديون لاتخاذ قرارات فورية.',
                      titleEn: 'Monthly Owner & GM Executive Review:',
                      descEn: 'Focused monthly analysis of scrap rates, 5-line unit costs, margins, and AR aging for immediate executive action.',
                    },
                    {
                      titleAr: 'تحديث اللوائح وتدريب الكوادر الجديدة:',
                      descAr: 'تعديل سقوف الصلاحيات (DoA) ومكونات الإنتاج (BOM) عند تغيّر الأسعار وتدريب أي موظف جديد ينضم للمصنع.',
                      titleEn: 'Policy Tuning & New-Hire Onboarding:',
                      descEn: 'Update DoA limits & BOM recipes as input prices shift, and train every new factory employee.',
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#36ECDE]' : 'text-[#0B6B65]'
                        }`}
                      />
                      <span className={isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}>
                        <strong className={isDark ? 'text-white' : 'text-[#00203F]'}>
                          {isAr ? item.titleAr : item.titleEn}{' '}
                        </strong>
                        {isAr ? item.descAr : item.descEn}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`pt-3 border-t flex flex-wrap gap-2 text-[11px] font-semibold ${
                  isDark ? 'border-white/10 text-[#36ECDE]' : 'border-[#E6E9EC] text-[#00203F]'
                }`}
              >
                <span className={`px-2.5 py-1 rounded ${isDark ? 'bg-white/10' : 'bg-[#E6E9EC]'}`}>
                  {isAr ? 'دوام جزئي + زيارات منتظمة ومتابعة يومية' : 'Part-Time Presence + Daily Follow-up'}
                </span>
                <span className={`px-2.5 py-1 rounded ${isDark ? 'bg-white/10' : 'bg-[#E6E9EC]'}`}>
                  {isAr ? 'جلسة شهرية مع الملاك وتدريب المستجدين' : 'Monthly Owner Review + Onboarding'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 3: EXECUTIVE CALLOUT BAR — OMNIOS SCALABILITY        */}
        {/* ========================================================= */}
        <div className="rounded-xl bg-[#00203F] text-white p-6 sm:p-8 shadow-xl border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#36ECDE] text-xs font-semibold">
                <Layers className="w-3.5 h-3.5 text-[#36ECDE]" />
                <span>{isAr ? 'جاهز للتوسع والنمو المستمر' : 'OmniOS Future Scalability'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-arabic-heading">
                {isAr
                  ? 'منظومة تنمو مع نمو مصنعكم: جاهزية فورية للتوسع والتصدير'
                  : 'Engineered to Scale with Your Plant: Ready for Expansion & Export'}
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed">
                {isAr
                  ? 'تم بناء OmniOS بهيكلية بيانات معيارية موحدة تتيح إضافة خطوط إنتاج جديدة، ربط فروع ومستودعات إقليمية، والتكامل مع أي أنظمة تخطيط موارد مؤسسية (ERP) مستقبلاً بنقرة واحدة ودون إعادة هيكلة للبيانات.'
                  : 'OmniOS is architected with a modular, standard schema that scales seamlessly as you add production lines, regional distribution centers, or enterprise ERP integrations with zero data refactoring.'}
              </p>
            </div>

            <div className="shrink-0">
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#36ECDE] text-[#00203F] text-xs sm:text-sm font-extrabold shadow-md">
                <Sparkles className="w-4 h-4 text-[#00203F]" />
                <span>{isAr ? 'هندسة معمارية قابلة للتوسع 100%' : '100% Scalable Architecture'}</span>
              </div>
            </div>
          </div>
        </div>

        </div>
      </section>
    </>
  );
}
