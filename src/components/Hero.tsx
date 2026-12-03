import { ArrowRight, ArrowLeft, Lock, Clock, TrendingDown, Eye, Factory } from 'lucide-react';
import { Lang } from '../data/ofiData';
import { Theme } from './Header';

interface HeroProps {
  lang: Lang;
  theme?: Theme;
  onNavigate: (sectionId: string) => void;
}

export function Hero({ lang, theme = 'dark', onNavigate }: HeroProps) {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const kpis = [
    {
      value: isAr ? 'أقل من 1.5%' : '< 1.5%',
      label: isAr ? 'سقف الهالك لخطوط الإنتاج الخمسة' : 'Scrap Ceiling across 5 Lines',
      sub: isAr ? 'إنذار أحمر فوري للملاك وحماية لهوامش الربح' : 'Instant management alert & margin protection',
      icon: TrendingDown,
    },
    {
      value: isAr ? '100% حوكمة ورقابة' : '100% Governed',
      label: isAr ? 'أقفال رقمية عبر كافة الإدارات' : 'Digital Gates Across All Depts',
      sub: isAr
        ? 'صلاحيات DoA، مطابقة ثلاثية، ائتمان، جودة، وضبط هالك عبر 8 إدارات'
        : 'DoA approvals, 3-Way Match, Credit, QC & Yield across all 8 departments',
      icon: Lock,
    },
    {
      value: isAr ? '8 إدارات حية' : '8 Live Depts',
      label: isAr ? '8 إدارات = 8 محطات = 8 شاشات حية' : '8 Departments = 8 Stops = 8 Live Screens',
      sub: isAr ? 'عمل متوازٍ وإشراف لحظي للملاك والمدير العام 24/7' : 'Parallel execution & 24/7 live oversight for Owners & GM',
      icon: Eye,
    },
    {
      value: isAr ? '3 أسابيع' : '3 Weeks',
      label: isAr ? 'مدة الإطلاق والتشغيل الكامل' : 'Fast Turnkey Go-Live',
      sub: isAr ? 'استيراد فوري لبيانات Excel السابقة دون تعطيل الإنتاج' : 'Instant Excel/CSV data migration with zero downtime',
      icon: Clock,
    },
  ];

  const productionLines = [
    { ar: 'الحليب المجفف', en: 'Milk Powder' },
    { ar: 'الشاي الفاخر', en: 'Premium Tea' },
    { ar: 'البن والقهوة المحمصة', en: 'Roasted Coffee' },
    { ar: 'زيوت الطعام النقية', en: 'Cooking Oil' },
    { ar: 'جبنة الموتزاريلا (صافي جولد)', en: 'Mozzarella (Safi GOLD)' },
  ];

  return (
    <section
      id="home"
      className={`relative pt-10 pb-16 sm:pt-16 sm:pb-24 border-b overflow-hidden ${
        isDark
          ? 'bg-gradient-to-b from-[#001529] via-[#00203F] to-[#1A1D21] border-white/10 text-white'
          : 'bg-gradient-to-b from-white via-white to-[#E6E9EC]/40 border-[#E6E9EC] text-[#2F2F2F]'
      }`}
    >
      {/* Subtle modern SaaS background grid */}
      <div
        className={`absolute inset-0 bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none ${
          isDark
            ? 'bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] opacity-30'
            : 'bg-[linear-gradient(to_right,#E6E9EC_1px,transparent_1px),linear-gradient(to_bottom,#E6E9EC_1px,transparent_1px)] opacity-40'
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Factory & Location Badge */}
        <div className="flex justify-center mb-6">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm shadow-sm border ${
              isDark
                ? 'bg-white/10 border-white/15 text-white/90 shadow-[0_0_12px_rgba(54,236,222,0.15)]'
                : 'bg-[#E6E9EC]/80 border-[#E6E9EC] text-[#2F2F2F]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${isDark ? 'bg-[#36ECDE]' : 'bg-[#0F766E]'}`} />
            <span className={`font-extrabold ${isDark ? 'text-white' : 'text-[#00203F]'}`}>
              {isAr ? 'عبر البحار للصناعات الغذائية (OFI)' : 'Overseas Food Industries (OFI)'}
            </span>
            <span className="text-slate-400">•</span>
            <span className={isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}>
              {isAr ? 'منطقة الرسيل الصناعية، مسقط، سلطنة عُمان' : 'Al Rusayl Industrial Estate, Muscat, Oman'}
            </span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight sm:leading-none mb-5 font-arabic-heading text-balance ${
              isDark ? 'text-white' : 'text-[#00203F]'
            }`}
          >
            {isAr ? (
              <>
                مصنعكم يعمل آلياً في{' '}
                <span
                  className={`underline decoration-4 underline-offset-8 whitespace-nowrap inline-block ${
                    isDark ? 'text-[#36ECDE] decoration-[#36ECDE]/60' : 'text-[#0F766E] decoration-[#0F766E]/50'
                  }`}
                >
                  8 محطات متوازية
                </span>
                <span
                  className={`block mt-3 text-2xl sm:text-4xl font-bold ${
                    isDark ? 'text-white/90' : 'text-[#00203F]'
                  }`}
                >
                  <span className="whitespace-nowrap inline-block">من 8:00 ص حتى 5:00 م</span>{' '}
                  —{' '}
                  <span className="whitespace-nowrap inline-block">بدون إكسيل</span>
                </span>
              </>
            ) : (
              <>
                Your Factory Automated in{' '}
                <span
                  className={`underline decoration-4 underline-offset-8 whitespace-nowrap inline-block ${
                    isDark ? 'text-[#36ECDE] decoration-[#36ECDE]/60' : 'text-[#0F766E] decoration-[#0F766E]/50'
                  }`}
                >
                  8 Parallel Stops
                </span>
                <span
                  className={`block mt-3 text-2xl sm:text-4xl font-bold ${
                    isDark ? 'text-white/90' : 'text-[#00203F]'
                  }`}
                >
                  <span className="whitespace-nowrap inline-block">8:00 AM to 5:00 PM</span>{' '}
                  —{' '}
                  <span className="whitespace-nowrap inline-block">Zero Excel</span>
                </span>
              </>
            )}
          </h1>

          <p
            className={`text-base sm:text-lg leading-relaxed max-w-3xl mx-auto ${
              isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
            }`}
          >
            {isAr ? (
              <>
                نظام التشغيل والإدارة المتكامل{' '}
                <strong className={isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}>OmniOS</strong>{' '}
                المُخصص لمصنع عبر البحار للصناعات الغذائية (OFI): يربط خطوط الإنتاج الخمسة، ويحوكم{' '}
                <strong className={isDark ? 'text-white' : 'text-[#00203F]'}>8 إدارات = 8 محطات = 8 شاشات حية</strong>
                ، مع استيراد كافة بياناتكم السابقة وملفات Excel فورياً بنقرة واحدة ودون إيقاف دقيقة واحدة من الإنتاج.
              </>
            ) : (
              <>
                The proprietary factory operating system{' '}
                <strong className={isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}>OmniOS</strong>{' '}
                designed for Overseas Food Industries (OFI) in Al Rusayl: unifying all 5 production lines, governing{' '}
                <strong className={isDark ? 'text-white' : 'text-[#00203F]'}>8 Departments = 8 Stops = 8 Live Screens</strong>
                , and importing your previous Excel/CSV records instantly with zero downtime.
              </>
            )}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mt-8">
            <button
              onClick={() => onNavigate('workflow')}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm sm:text-base font-extrabold transition-colors duration-150 active:scale-98 cursor-pointer ${
                isDark
                  ? 'bg-[#36ECDE] text-[#00203F] hover:bg-[#25d8cb] shadow-[0_0_20px_rgba(54,236,222,0.35)]'
                  : 'bg-[#0F766E] text-white hover:bg-[#115E59] shadow-md'
              }`}
            >
              <span>{isAr ? 'استكشف الـ 8 محطات المتوازية (٨ ص–٥ م)' : 'Explore 8 Parallel Stops (8 AM–5 PM)'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('simulator')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm sm:text-base font-bold transition-colors duration-150 shadow-sm cursor-pointer border ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-[#36ECDE]/60'
                  : 'bg-white hover:bg-slate-50 text-[#00203F] border-[#E6E9EC] hover:border-[#00203F]/40'
              }`}
            >
              <span>{isAr ? 'استعراض الشاشات الـ 8 الحية' : 'Explore 8 Live System Screens'}</span>
            </button>
          </div>
        </div>

        {/* 5 Governed Production Lines Strip */}
        <div
          className={`max-w-4xl mx-auto mb-14 p-4 rounded-xl border ${
            isDark
              ? 'bg-[#00203F]/60 border-white/10 text-white'
              : 'bg-slate-100/80 border-slate-200 text-[#00203F]'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start">
            <div className="flex items-center gap-2 shrink-0">
              <Factory className={`w-4 h-4 ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`} />
              <span className={`text-xs font-bold uppercase ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
                {isAr ? 'خطوط الإنتاج الخمسة المحكومة:' : '5 Governed Lines:'}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {productionLines.map((line, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                    isDark
                      ? 'bg-white/10 text-white/90 border-white/15'
                      : 'bg-white text-[#2F2F2F] border-slate-200 shadow-xs'
                  }`}
                >
                  {isAr ? line.ar : line.en}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Executive KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-xl border flex flex-col justify-between ${
                  isDark
                    ? 'bg-[#1A1D21]/90 border-white/10 text-white hover:border-[#36ECDE]/50 shadow-lg'
                    : 'bg-white border-[#E6E9EC] text-[#2F2F2F] hover:border-[#00203F]/20 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className={`text-2xl sm:text-3xl font-black mb-2 kpi-value ${isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]'}`}>
                    {kpi.value}
                  </div>

                  <h3
                    className={`text-sm font-bold mb-1.5 font-arabic-heading ${
                      isDark ? 'text-white' : 'text-[#00203F]'
                    }`}
                  >
                    {kpi.label}
                  </h3>
                </div>

                <p
                  className={`text-xs leading-relaxed mt-2 pt-2 border-t ${
                    isDark
                      ? 'text-[#E6E9EC]/70 border-white/10'
                      : 'text-slate-500 border-slate-100'
                  }`}
                >
                  {kpi.sub}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
