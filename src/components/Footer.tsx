import { MessageSquare, Printer, ArrowUp, MapPin } from 'lucide-react';
import { ThreeLogosStrip } from './LogoPill';
import { Lang } from '../data/ofiData';
import { Theme } from './Header';

interface FooterProps {
  lang: Lang;
  theme?: Theme;
  onScrollToTop: () => void;
}

export function Footer({ lang, theme = 'dark', onScrollToTop }: FooterProps) {
  const isAr = lang === 'ar';

  const whatsappUrl =
    'https://api.whatsapp.com/send?phone=96892940008&text=' +
    encodeURIComponent(
      isAr
        ? 'السلام عليكم، بخصوص منظومة OmniOS لأتمتة وتشغيل وحوكمة مصنع عبر البحار للصناعات الغذائية (OFI) بمنطقة الرسيل الصناعية.'
        : 'Hello, regarding the OmniOS Factory Operating & Automation System for Overseas Food Industries (OFI) in Al Rusayl Industrial Estate.'
    );

  return (
    <footer className="bg-[#00203F] text-white border-t border-white/10 pt-16 pb-12 overflow-hidden relative">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-56 bg-[#36ECDE]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Executive Closing Statement Box */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#00172D] border border-white/10 text-center max-w-4xl mx-auto mb-14 shadow-2xl">
          <span className="inline-block text-xs font-bold text-[#36ECDE] bg-[#36ECDE]/10 px-3.5 py-1.5 rounded-full border border-[#36ECDE]/30 mb-4">
            {isAr ? 'OmniOS · درع الحوكمة والشريك التشغيلي' : 'OmniOS · Operational Shield & Operating Partner'}
          </span>
          <h3 className="text-xl sm:text-3xl font-extrabold text-white mb-4 leading-snug font-arabic-heading">
            {isAr ? (
              <>
                منظومة OmniOS ليست مجرد برمجيات،
                <br />
                بل بنية تشغيل متكاملة تحمي أرباح المصنع وتدير كافة عملياته بدون إكسيل
              </>
            ) : (
              <>
                OmniOS is not mere software;
                <br />
                it is an institutional operating shield protecting factory profitability
              </>
            )}
          </h3>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl mx-auto mb-8">
            {isAr
              ? 'نهدف إلى تمكين رؤية الملاك والمدير العام لشركة عبر البحار للصناعات الغذائية من قيادة المصنع بأعلى درجات الانضباط المالي والشفافية عبر خطوط الإنتاج الخمسة.'
              : 'Dedicated to empowering the executive leadership of Overseas Food Industries in steering the factory with absolute operational discipline and profitability protection.'}
          </p>

          {/* Action Buttons: High-Contrast Mint Button with #00203F Bold Text */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-extrabold text-xs sm:text-sm bg-[#36ECDE] text-[#00203F] hover:bg-[#25d8cb] transition-all shadow-lg shadow-[#36ECDE]/20 active:scale-98"
            >
              <MessageSquare className="w-4 h-4 fill-[#00203F]" />
              <span>{isAr ? 'محادثة فورية عبر واتساب' : 'Direct Executive WhatsApp Consultation'}</span>
            </a>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all shadow-sm"
            >
              <Printer className="w-4 h-4 text-[#36ECDE]" />
              <span>{isAr ? 'طباعة / حفظ كملف PDF' : 'Print / Save as PDF'}</span>
            </button>
          </div>
        </div>

        {/* 3-LOGO PARTNERSHIP TRUST STRIP (CRISP ON CORE NAVY #00203F, NO BOXES, NO '×') */}
        <div className="flex flex-col items-center justify-center mb-8 pb-8 border-b border-white/10">
          <ThreeLogosStrip variant="footer" isDarkBg={true} />

          <div className="mt-4 text-xs text-white/70 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#36ECDE]" />
            <span>
              {isAr
                ? 'OmniOS بواسطة Omni Turnkey · منطقة الرسيل الصناعية، مسقط، سلطنة عُمان'
                : 'OmniOS by Omni Turnkey · Al Rusayl Industrial Estate, Muscat, Oman'}
            </span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <div>
            © {new Date().getFullYear()} Omni Turnkey & Overseas Food Industries (OFI). {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>

          <button
            onClick={onScrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 border border-white/20 hover:bg-white/20 text-white transition-colors shadow-sm cursor-pointer"
          >
            <span>{isAr ? 'العودة للأعلى' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#36ECDE]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
