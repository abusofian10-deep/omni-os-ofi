import { useState, useEffect, useCallback, useRef } from 'react';
import { Lang } from './data/ofiData';
import { Header, Theme } from './components/Header';
import { Hero } from './components/Hero';
import { DailyWorkflow } from './components/DailyWorkflow';
import {
  RoleSimulator,
  RoleTab,
  SharedGovernanceProps,
  AuditLogEntry,
  CashEntry,
  AttendanceRecord,
  ArInvoice,
} from './components/RoleSimulator';
import { GovernanceAndLaunch } from './components/GovernanceAndLaunch';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'workflow', 'simulator', 'governance', 'launch'];

interface HistoryState {
  section: string;
  activeTab: RoleTab;
  scrollY: number;
}

const getInitialAttendance = (): AttendanceRecord[] => [
  {
    id: 'att-1',
    staffRole: 'موظف #01 — مشرف صالة الإنتاج',
    staffRoleEn: 'Staff #01 — Floor Supervisor',
    status: 'present',
    time: '07:55',
  },
  {
    id: 'att-2',
    staffRole: 'موظف #07 — أمين المستودع والتبريد',
    staffRoleEn: 'Staff #07 — Cold Warehouse Keeper',
    status: 'present',
    time: '07:58',
  },
  {
    id: 'att-3',
    staffRole: 'موظف #09 — سائق التبريد (التوزيع)',
    staffRoleEn: 'Staff #09 — Reefer Delivery Driver',
    status: 'leave',
    time: '08:10',
  },
];

const getInitialArInvoices = (): ArInvoice[] => [
  {
    id: 'INV-2026-039',
    clientAr: 'مجموعة هايبرماركت لولو',
    clientEn: 'Lulu Hypermarket Group',
    amount: 2400,
    dueInDays: 18,
    sourceTag: '05+06',
    collected: false,
  },
  {
    id: 'INV-2026-041',
    clientAr: 'مركز سلطان',
    clientEn: 'The Sultan Center',
    amount: 1950,
    dueInDays: 27,
    sourceTag: '05+06',
    collected: false,
  },
];

const getInitialCashEntries = (): CashEntry[] => [
  {
    id: 'c-1',
    type: 'in',
    descAr: 'تحصيل فاتورة مركز سلطان (تحويل بنكي)',
    descEn: 'Sultan Center Invoice Settlement (Bank)',
    amount: 28450,
    time: '10:30',
  },
  {
    id: 'c-2',
    type: 'out',
    descAr: 'دفعة مورد مواد تغليف (مطابقة ثلاثية مكتملة)',
    descEn: 'Packaging Vendor Payment (3-Way Matched)',
    amount: 19200,
    time: '11:45',
  },
];

const getInitialAuditLogs = (): AuditLogEntry[] => [
  {
    id: 'log-1',
    time: '09:15',
    actorAr: 'الملاك (اعتماد مالي)',
    actorEn: 'Owners (DoA Sign-off)',
    actionAr: 'اعتماد أمر توريد زيت ذرة خام 10 طن (4,200 ر.ع.)',
    actionEn: 'Approved Bulk Corn Oil PO 10t (4,200 OMR)',
    status: 'approved',
  },
  {
    id: 'log-2',
    time: '08:40',
    actorAr: 'المدير العام (اعتماد تشغيلي)',
    actorEn: 'General Management (Operational)',
    actionAr: 'اعتماد شراء كراتين شاي ومواد تغليف (1,150 ر.ع.)',
    actionEn: 'Approved Tea Carton Packaging PO (1,150 OMR)',
    status: 'approved',
  },
];

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<Theme>('dark'); // Default: Dark Mode
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeDept, setActiveDept] = useState<RoleTab>('owners');
  const [historyDepth, setHistoryDepth] = useState<number>(0);
  const [demoResetNonce, setDemoResetNonce] = useState<number>(0);

  const isRestoringPopstate = useRef(false);

  // =========================================================================
  // SHARED CROSS-DEPARTMENT GOVERNANCE & OPERATIONAL STATE (01 <-> 08)
  // Zero localStorage persistence so browser refresh always starts 100% fresh.
  // =========================================================================
  // 01: HR & Attendance
  const [payrollStatus, setPayrollStatus] = useState<'draft' | 'pending' | 'approved' | 'rejected'>('draft');
  const [payrollDecisionNote, setPayrollDecisionNote] = useState<string>('');
  const [incentiveLineScrap, setIncentiveLineScrap] = useState<number>(1.2);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(getInitialAttendance);

  // 02: Warehouse & Cold Chain
  const [issuedRawQty, setIssuedRawQty] = useState<number>(1000);
  const [grnVerified, setGrnVerified] = useState<boolean>(false);
  const [coldTempStr, setColdTempStr] = useState<string>('3.2');
  const [lot092Stock, setLot092Stock] = useState<number>(650);
  const [lot104Stock, setLot104Stock] = useState<number>(1200);

  // 03: Purchasing & Suppliers
  const [prMaterial, setPrMaterial] = useState<string>('milk-powder');
  const [prQtyStr, setPrQtyStr] = useState<string>('800');
  const [prAmountStr, setPrAmountStr] = useState<string>('1450');
  const [poStatus, setPoStatus] = useState<'draft' | 'pending' | 'approved' | 'rejected'>('draft');
  const [poDecisionNote, setPoDecisionNote] = useState<string>('');
  const [vendorStatus, setVendorStatus] = useState<'registered' | 'unregistered' | 'pending' | 'approved' | 'rejected'>('registered');
  const [unregisteredVendorName, setUnregisteredVendorName] = useState<string>('مؤسسة التوريد الجديدة');
  const [vendorDecisionNote, setVendorDecisionNote] = useState<string>('');

  // 04: Production & Yield
  const [selectedProductionLine, setSelectedProductionLine] = useState<string>('mozzarella-cheese');
  const [batchCode, setBatchCode] = useState<string>('JO-104-MOZ-2026');
  const [outputQtyStr, setOutputQtyStr] = useState<string>('988');
  const [scrapNote, setScrapNote] = useState<string>('');

  // 05: Sales & B2B Credit
  const [selectedClient, setSelectedClient] = useState<string>('coastal');
  const [salesProductLine, setSalesProductLine] = useState<string>('mozzarella-cheese');
  const [salesOrderAmountStr, setSalesOrderAmountStr] = useState<string>('1800');
  const [creditStatus, setCreditStatus] = useState<'clear' | 'locked' | 'pending' | 'approved' | 'rejected'>('locked');
  const [creditDecisionNote, setCreditDecisionNote] = useState<string>('');

  // 06: QC & Delivery
  const [qcChecks, setQcChecks] = useState({
    seal: true,
    weight: true,
    temperature: true,
    organoleptic: false,
  });
  const [podUploaded, setPodUploaded] = useState<boolean>(false);
  const [dispatchIssued, setDispatchIssued] = useState<boolean>(false);

  // 07: Finance, 3-Way Match & AR Credit Invoices
  const [invoiceVerified, setInvoiceVerified] = useState<boolean>(false);
  const [paymentApproved, setPaymentApproved] = useState<boolean>(false);
  const [arInvoices, setArInvoices] = useState<ArInvoice[]>(getInitialArInvoices);
  const [cashEntries, setCashEntries] = useState<CashEntry[]>(getInitialCashEntries);

  // 08: Owners Audit Log
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(getInitialAuditLogs);

  // Sync dir and lang attributes on the <html> root element
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.title =
      lang === 'ar'
        ? 'OmniOS | نظام تشغيل وأتمتة المصانع — Omni Turnkey × OFI'
        : 'OmniOS Factory Automation & Operating System | Omni Turnkey × OFI';
  }, [lang]);

  // Sync dark class on documentElement
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Initialize base browser history state & bind popstate listener
  useEffect(() => {
    const initialState: HistoryState = {
      section: 'home',
      activeTab: 'owners',
      scrollY: 0,
    };
    window.history.replaceState(initialState, '', window.location.pathname);

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as HistoryState | null;
      if (!state) return;

      isRestoringPopstate.current = true;
      if (state.activeTab) {
        setActiveDept(state.activeTab);
      }
      if (state.section) {
        setActiveSection(state.section);
      }
      setHistoryDepth((d) => Math.max(0, d - 1));

      // Restore exact scroll position cleanly after state commit
      requestAnimationFrame(() => {
        window.scrollTo({
          top: typeof state.scrollY === 'number' ? state.scrollY : 0,
          behavior: 'smooth',
        });
        setTimeout(() => {
          isRestoringPopstate.current = false;
        }, 120);
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll-Spy with IntersectionObserver across all 5 sections
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      if (isRestoringPopstate.current) return;
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length > 0) {
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topEntry = visibleEntries[0];
        if (topEntry.target.id && SECTION_IDS.includes(topEntry.target.id)) {
          setActiveSection(topEntry.target.id);
        }
      }
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-15% 0px -45% 0px',
      threshold: [0.05, 0.15, 0.3, 0.5],
    });

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Push browser history state, snapshotting current scrollY first so Browser Back restores exact location
  const pushBrowserState = useCallback(
    (nextSection: string, nextDept: RoleTab, scrollTargetElId?: string) => {
      const currentSnapshot: HistoryState = {
        section: activeSection,
        activeTab: activeDept,
        scrollY: window.scrollY,
      };
      window.history.replaceState(currentSnapshot, '', window.location.hash || window.location.pathname);

      let targetY = window.scrollY;
      if (scrollTargetElId) {
        const targetEl = document.getElementById(scrollTargetElId);
        if (targetEl) {
          targetY = targetEl.getBoundingClientRect().top + window.scrollY - 76;
        }
      }

      const nextState: HistoryState = {
        section: nextSection,
        activeTab: nextDept,
        scrollY: Math.max(0, targetY),
      };
      const hashUrl = nextSection === 'simulator' ? `#dept-${nextDept}` : `#${nextSection}`;
      window.history.pushState(nextState, '', hashUrl);
      setHistoryDepth((d) => d + 1);
    },
    [activeSection, activeDept]
  );

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (sectionId: string) => {
    pushBrowserState(sectionId, activeDept, sectionId);
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToDepartment = (dept: RoleTab, fromSection: string = 'simulator') => {
    const shouldScrollToSimulator = fromSection !== 'simulator' || activeSection !== 'simulator';
    pushBrowserState('simulator', dept, shouldScrollToSimulator ? 'simulator' : undefined);
    setActiveDept(dept);
    setActiveSection('simulator');
    if (shouldScrollToSimulator) {
      const el = document.getElementById('simulator');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleBrowserBack = () => {
    window.history.back();
  };

  const handleResetDemo = useCallback(() => {
    setPayrollStatus('draft');
    setPayrollDecisionNote('');
    setIncentiveLineScrap(1.2);
    setAttendanceRecords(getInitialAttendance());

    setIssuedRawQty(1000);
    setGrnVerified(false);
    setColdTempStr('3.2');
    setLot092Stock(650);
    setLot104Stock(1200);

    setPrMaterial('milk-powder');
    setPrQtyStr('800');
    setPrAmountStr('1450');
    setPoStatus('draft');
    setPoDecisionNote('');
    setVendorStatus('registered');
    setUnregisteredVendorName('مؤسسة التوريد الجديدة');
    setVendorDecisionNote('');

    setSelectedProductionLine('mozzarella-cheese');
    setBatchCode('JO-104-MOZ-2026');
    setOutputQtyStr('988');
    setScrapNote('');

    setSelectedClient('coastal');
    setSalesProductLine('mozzarella-cheese');
    setSalesOrderAmountStr('1800');
    setCreditStatus('locked');
    setCreditDecisionNote('');

    setQcChecks({
      seal: true,
      weight: true,
      temperature: true,
      organoleptic: false,
    });
    setPodUploaded(false);
    setDispatchIssued(false);

    setInvoiceVerified(false);
    setPaymentApproved(false);
    setArInvoices(getInitialArInvoices());
    setCashEntries(getInitialCashEntries());
    setAuditLogs(getInitialAuditLogs());

    setDemoResetNonce((n) => n + 1);
  }, []);

  const handleScrollToTop = () => {
    pushBrowserState('home', activeDept, 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  // Bundle all shared states and setters cleanly
  const sharedGovernance: SharedGovernanceProps = {
    payrollStatus,
    setPayrollStatus,
    payrollDecisionNote,
    setPayrollDecisionNote,
    incentiveLineScrap,
    setIncentiveLineScrap,
    attendanceRecords,
    setAttendanceRecords,
    issuedRawQty,
    setIssuedRawQty,
    grnVerified,
    setGrnVerified,
    coldTempStr,
    setColdTempStr,
    lot092Stock,
    setLot092Stock,
    lot104Stock,
    setLot104Stock,
    prMaterial,
    setPrMaterial,
    prQtyStr,
    setPrQtyStr,
    prAmountStr,
    setPrAmountStr,
    poStatus,
    setPoStatus,
    poDecisionNote,
    setPoDecisionNote,
    vendorStatus,
    setVendorStatus,
    unregisteredVendorName,
    setUnregisteredVendorName,
    vendorDecisionNote,
    setVendorDecisionNote,
    selectedProductionLine,
    setSelectedProductionLine,
    batchCode,
    setBatchCode,
    outputQtyStr,
    setOutputQtyStr,
    scrapNote,
    setScrapNote,
    selectedClient,
    setSelectedClient,
    salesProductLine,
    setSalesProductLine,
    salesOrderAmountStr,
    setSalesOrderAmountStr,
    creditStatus,
    setCreditStatus,
    creditDecisionNote,
    setCreditDecisionNote,
    qcChecks,
    setQcChecks,
    podUploaded,
    setPodUploaded,
    dispatchIssued,
    setDispatchIssued,
    invoiceVerified,
    setInvoiceVerified,
    paymentApproved,
    setPaymentApproved,
    arInvoices,
    setArInvoices,
    cashEntries,
    setCashEntries,
    auditLogs,
    setAuditLogs,
  };

  return (
    <div
      className={`min-h-screen overflow-x-hidden selection:bg-[#36ECDE] selection:text-[#00203F] ${
        theme === 'dark' ? 'bg-[#001529] text-[#E6E9EC]' : 'bg-white text-[#2F2F2F]'
      } ${lang === 'ar' ? 'font-arabic' : 'font-english'}`}
    >
      {/* 1. STICKY TOP HEADER */}
      <Header
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
      />

      <main className="w-full overflow-x-hidden">
        {/* 2. #home — EXECUTIVE SAAS HERO */}
        <Hero
          lang={lang}
          theme={theme}
          onNavigate={handleNavigate}
        />

        {/* 3. #workflow — 8 PARALLEL STOPS WORKDAY */}
        <DailyWorkflow
          lang={lang}
          theme={theme}
          onNavigateToDepartment={(dept) => handleNavigateToDepartment(dept, 'workflow')}
        />

        {/* 4. #simulator — 8 INTERCONNECTED LIVE SYSTEM SCREENS */}
        <RoleSimulator
          lang={lang}
          theme={theme}
          activeDepartment={activeDept}
          onDepartmentChange={(dept) => handleNavigateToDepartment(dept, 'simulator')}
          canGoBack={historyDepth > 0}
          onGoBack={handleBrowserBack}
          onResetDemo={handleResetDemo}
          resetNonce={demoResetNonce}
          shared={sharedGovernance}
        />

        {/* 5. #governance & #launch */}
        <GovernanceAndLaunch
          lang={lang}
          theme={theme}
        />
      </main>

      {/* 6. EXECUTIVE FOOTER */}
      <Footer
        lang={lang}
        theme={theme}
        onScrollToTop={handleScrollToTop}
      />
    </div>
  );
}

export default App;
