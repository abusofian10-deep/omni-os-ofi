import { useState } from 'react';
import { Globe, Menu, X, Sun, Moon } from 'lucide-react';
import { LogoPill } from './LogoPill';
import { Lang } from '../data/ofiData';

export type Theme = 'dark' | 'light';

interface HeaderProps {
  lang: Lang;
  theme: Theme;
  activeSection: string;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  lang,
  theme,
  activeSection,
  onToggleLang,
  onToggleTheme,
  onNavigate,
}: HeaderProps) {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Exact 5 short, punchy executive tabs
  const navTabs = [
    { id: 'home', label: isAr ? 'الرئيسية' : 'Home' },
    { id: 'workflow', label: isAr ? 'رحلة العمل' : 'Daily Flow' },
    { id: 'simulator', label: isAr ? 'شاشات الإدارات' : '8 Screens' },
    { id: 'governance', label: isAr ? 'بوابات الحوكمة' : 'Governance' },
    { id: 'launch', label: isAr ? 'الإطلاق والدعم' : 'Launch & Support' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#00203F] border-b border-white/10 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Desktop & Tablet Header Bar — Always Core Navy (#00203F) for 100% Logo Contrast */}
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Start Side: Omni Turnkey White Logo + Thin Hairline + OFI Logo (White Glass Wrapper) */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="focus:outline-none focus:ring-2 focus:ring-[#36ECDE] rounded p-1"
              title="OmniOS by Omni Turnkey"
            >
              <LogoPill type="omni" variant="header" isDarkBg={true} />
            </a>

            <div className="h-6 sm:h-7 w-px shrink-0 bg-white/20" aria-hidden="true" />

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="focus:outline-none focus:ring-2 focus:ring-[#36ECDE] rounded p-1"
              title={isAr ? 'عبر البحار للصناعات الغذائية (OFI)' : 'Overseas Food Industries (OFI)'}
            >
              <LogoPill type="ofi" variant="header" isDarkBg={true} />
            </a>
          </div>

          {/* Center: Desktop Nav (5 Glowing Pill Navigation Buttons) */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navTabs.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id)}
                  className={`px-3 xl:px-3.5 py-2 rounded-lg font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer select-none ${
                    isAr ? 'font-arabic-heading text-[15px]' : 'text-xs xl:text-sm'
                  } ${
                    isActive
                      ? 'bg-[#36ECDE] text-[#00203F] shadow-[0_0_18px_rgba(54,236,222,0.45)]'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* End Side: Made in Oman Logo + Divider + Theme Toggle + AR/EN Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden sm:block">
              <LogoPill type="made-in-oman" variant="header" isDarkBg={true} />
            </div>

            <div className="hidden sm:block h-6 sm:h-7 w-px shrink-0 bg-white/20" aria-hidden="true" />

            {/* Dark / Light Theme Toggle Button (Instant 0ms Theme Switch) */}
            <button
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center p-2 rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer border bg-white/10 hover:bg-white/20 text-amber-300 border-white/20 hover:border-amber-300/60"
              title={
                isDark
                  ? isAr ? 'التبديل الفوري إلى الوضع الفاتح' : 'Switch to Light Mode'
                  : isAr ? 'التبديل الفوري إلى الوضع الداكن' : 'Switch to Dark Mode'
              }
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-300 fill-amber-300/20" />
              ) : (
                <Moon className="w-4 h-4 text-[#36ECDE]" />
              )}
            </button>

            {/* Language Toggle Button */}
            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 cursor-pointer border bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-[#36ECDE]/60"
              title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              <Globe className="w-3.5 h-3.5 text-[#36ECDE]" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#36ECDE]"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#36ECDE]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-5 space-y-2 border-b bg-[#001529] border-white/10 text-white shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
            <span className="text-xs font-bold text-white/60">
              {isAr ? 'أقسام المنظومة' : 'OmniOS Navigation'}
            </span>
            <div className="sm:hidden">
              <LogoPill type="made-in-oman" variant="header" isDarkBg={true} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {navTabs.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id)}
                  className={`w-full text-start px-4 py-2.5 rounded-lg font-bold whitespace-nowrap transition-colors duration-150 ${
                    isAr ? 'font-arabic-heading text-[15px]' : 'text-sm'
                  } ${
                    isActive
                      ? 'bg-[#36ECDE] text-[#00203F] shadow-[0_0_12px_rgba(54,236,222,0.4)]'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
