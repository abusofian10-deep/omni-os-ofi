import { useState, useRef, useEffect, type Dispatch, type SetStateAction } from 'react';
import {
  Crown,
  Calculator,
  ShoppingCart,
  Factory,
  Warehouse,
  Truck,
  Check,
  X,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Thermometer,
  FileText,
  Camera,
  MapPin,
  Sparkles,
  Lock,
  EyeOff,
  Users,
  Briefcase,
  CalendarCheck,
  Upload,
  Radio,
  ChevronLeft,
  ChevronRight,
  CornerUpLeft,
  CornerUpRight,
  ArrowRight,
  ArrowLeft,
  UserPlus,
  Receipt,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { Lang, PRODUCTION_LINES_DATA } from '../data/ofiData';
import { Theme } from './Header';

export type RoleTab =
  | 'hr'
  | 'inventory'
  | 'purchasing'
  | 'production'
  | 'sales'
  | 'qc'
  | 'accounting'
  | 'owners';

export interface AuditLogEntry {
  id: string;
  time: string;
  actorAr: string;
  actorEn: string;
  actionAr: string;
  actionEn: string;
  status: 'approved' | 'rejected' | 'pending';
}

export interface CashEntry {
  id: string;
  type: 'in' | 'out';
  descAr: string;
  descEn: string;
  amount: number;
  time: string;
}

export interface AttendanceRecord {
  id: string;
  staffRole: string;
  staffRoleEn?: string;
  status: 'present' | 'leave' | 'absent';
  time: string;
}

export interface ArInvoice {
  id: string;
  clientAr: string;
  clientEn: string;
  amount: number;
  dueInDays: number;
  sourceTag: string;
  collected: boolean;
}

export interface SharedGovernanceProps {
  payrollStatus: 'draft' | 'pending' | 'approved' | 'rejected';
  setPayrollStatus: Dispatch<SetStateAction<'draft' | 'pending' | 'approved' | 'rejected'>>;
  payrollDecisionNote: string;
  setPayrollDecisionNote: Dispatch<SetStateAction<string>>;
  incentiveLineScrap: number;
  setIncentiveLineScrap: Dispatch<SetStateAction<number>>;
  attendanceRecords: AttendanceRecord[];
  setAttendanceRecords: Dispatch<SetStateAction<AttendanceRecord[]>>;

  issuedRawQty: number;
  setIssuedRawQty: Dispatch<SetStateAction<number>>;
  grnVerified: boolean;
  setGrnVerified: Dispatch<SetStateAction<boolean>>;
  coldTempStr: string;
  setColdTempStr: Dispatch<SetStateAction<string>>;
  lot092Stock: number;
  setLot092Stock: Dispatch<SetStateAction<number>>;
  lot104Stock: number;
  setLot104Stock: Dispatch<SetStateAction<number>>;

  prMaterial: string;
  setPrMaterial: Dispatch<SetStateAction<string>>;
  prQtyStr: string;
  setPrQtyStr: Dispatch<SetStateAction<string>>;
  prAmountStr: string;
  setPrAmountStr: Dispatch<SetStateAction<string>>;
  poStatus: 'draft' | 'pending' | 'approved' | 'rejected';
  setPoStatus: Dispatch<SetStateAction<'draft' | 'pending' | 'approved' | 'rejected'>>;
  poDecisionNote: string;
  setPoDecisionNote: Dispatch<SetStateAction<string>>;
  vendorStatus: 'registered' | 'unregistered' | 'pending' | 'approved' | 'rejected';
  setVendorStatus: Dispatch<SetStateAction<'registered' | 'unregistered' | 'pending' | 'approved' | 'rejected'>>;
  unregisteredVendorName: string;
  setUnregisteredVendorName: Dispatch<SetStateAction<string>>;
  vendorDecisionNote: string;
  setVendorDecisionNote: Dispatch<SetStateAction<string>>;

  selectedProductionLine: string;
  setSelectedProductionLine: Dispatch<SetStateAction<string>>;
  batchCode: string;
  setBatchCode: Dispatch<SetStateAction<string>>;
  outputQtyStr: string;
  setOutputQtyStr: Dispatch<SetStateAction<string>>;
  scrapNote: string;
  setScrapNote: Dispatch<SetStateAction<string>>;

  selectedClient: string;
  setSelectedClient: Dispatch<SetStateAction<string>>;
  salesProductLine: string;
  setSalesProductLine: Dispatch<SetStateAction<string>>;
  salesOrderAmountStr: string;
  setSalesOrderAmountStr: Dispatch<SetStateAction<string>>;
  creditStatus: 'clear' | 'locked' | 'pending' | 'approved' | 'rejected';
  setCreditStatus: Dispatch<SetStateAction<'clear' | 'locked' | 'pending' | 'approved' | 'rejected'>>;
  creditDecisionNote: string;
  setCreditDecisionNote: Dispatch<SetStateAction<string>>;

  qcChecks: {
    seal: boolean;
    weight: boolean;
    temperature: boolean;
    organoleptic: boolean;
  };
  setQcChecks: Dispatch<
    SetStateAction<{
      seal: boolean;
      weight: boolean;
      temperature: boolean;
      organoleptic: boolean;
    }>
  >;
  podUploaded: boolean;
  setPodUploaded: Dispatch<SetStateAction<boolean>>;
  dispatchIssued: boolean;
  setDispatchIssued: Dispatch<SetStateAction<boolean>>;

  invoiceVerified: boolean;
  setInvoiceVerified: Dispatch<SetStateAction<boolean>>;
  paymentApproved: boolean;
  setPaymentApproved: Dispatch<SetStateAction<boolean>>;
  arInvoices: ArInvoice[];
  setArInvoices: Dispatch<SetStateAction<ArInvoice[]>>;
  cashEntries: CashEntry[];
  setCashEntries: Dispatch<SetStateAction<CashEntry[]>>;

  auditLogs: AuditLogEntry[];
  setAuditLogs: Dispatch<SetStateAction<AuditLogEntry[]>>;
}

interface RoleSimulatorProps {
  lang: Lang;
  theme?: Theme;
  activeDepartment?: RoleTab;
  onDepartmentChange?: (dept: RoleTab) => void;
  canGoBack?: boolean;
  onGoBack?: () => void;
  onResetDemo?: () => void;
  resetNonce?: number;
  shared: SharedGovernanceProps;
}

export function RoleSimulator({
  lang,
  theme = 'dark',
  activeDepartment,
  onDepartmentChange,
  canGoBack = false,
  onGoBack,
  onResetDemo,
  resetNonce = 0,
  shared,
}: RoleSimulatorProps) {
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const [internalTab, setInternalTab] = useState<RoleTab>('owners');
  const activeTab = activeDepartment !== undefined ? activeDepartment : internalTab;

  const JumpArrow = isAr ? ArrowLeft : ArrowRight;

  const screenContainerRef = useRef<HTMLDivElement>(null);
  const glowTimerRef = useRef<number | null>(null);
  const [jumpContext, setJumpContext] = useState<{
    sourceTab: RoleTab;
    targetTab: RoleTab;
    glowing: boolean;
  } | null>(null);

  // Read-Only Executive Scrap Modal inside Screen 08
  const [scrapModalOpen, setScrapModalOpen] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if (glowTimerRef.current) {
        window.clearTimeout(glowTimerRef.current);
      }
    };
  }, []);

  const handleTabSelect = (tab: RoleTab) => {
    setInternalTab(tab);
    if (onDepartmentChange) {
      onDepartmentChange(tab);
    }
  };

  const triggerCrossJump = (targetTab: RoleTab) => {
    const sourceTab = activeTab;
    setJumpContext({ sourceTab, targetTab, glowing: true });
    if (glowTimerRef.current) {
      window.clearTimeout(glowTimerRef.current);
    }
    glowTimerRef.current = window.setTimeout(() => {
      setJumpContext((prev) => (prev ? { ...prev, glowing: false } : null));
    }, 2000);

    handleTabSelect(targetTab);

    requestAnimationFrame(() => {
      if (screenContainerRef.current) {
        const headerEl = document.querySelector('header');
        const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80;
        const rect = screenContainerRef.current.getBoundingClientRect();
        const targetTop = Math.max(0, rect.top + window.scrollY - headerHeight - 12);
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  };

  // Shared surface classes (0ms instant switch)
  const cardCls = isDark
    ? 'bg-[#00203F]/75 border border-white/10 text-white shadow-lg'
    : 'bg-white border border-[#E6E9EC] text-[#2F2F2F] shadow-sm';
  const subCardCls = isDark
    ? 'bg-[#001529] border border-white/10 text-[#E6E9EC]'
    : 'bg-slate-50 border border-[#E6E9EC] text-[#2F2F2F]';
  const inputCls = isDark
    ? 'bg-[#001529] border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#36ECDE]'
    : 'bg-white border border-[#E6E9EC] text-[#00203F] focus:outline-none focus:ring-2 focus:ring-[#00203F]';
  const headingCls = isDark ? 'text-white' : 'text-[#00203F]';
  const mutedCls = isDark ? 'text-white/60' : 'text-slate-600';
  const dividerCls = isDark ? 'border-white/10' : 'border-[#E6E9EC]';
  const primaryBtnCls = isDark
    ? 'bg-[#36ECDE] hover:bg-[#25d8cb] text-[#00203F]'
    : 'bg-[#0F766E] hover:bg-[#115E59] text-white';
  const accentTextCls = isDark ? 'text-[#36ECDE]' : 'text-[#0F766E]';
  const accentSoftBoxCls = isDark
    ? 'bg-[#36ECDE]/15 border-[#36ECDE]/50'
    : 'bg-[#CCFBF1]/70 border-[#0F766E]/35';
  const amberSoftBoxCls = isDark
    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
    : 'bg-[#FEF3C7] border-amber-500/60 text-[#92400E]';
  const amberTextCls = isDark ? 'text-amber-400' : 'text-[#92400E]';
  const footnoteCls = `text-xs opacity-80 border-t pt-3 mt-4 leading-relaxed ${dividerCls} ${
    isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'
  }`;

  // Destructure lifted shared states
  const {
    payrollStatus,
    setPayrollStatus,
    payrollDecisionNote,
    setPayrollDecisionNote,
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
  } = shared;

  // String states for numeric inputs (eliminates sticky 0!)
  const [issueBatchQtyStr, setIssueBatchQtyStr] = useState<string>('1000');
  const [cashAmountStr, setCashAmountStr] = useState<string>('1250');

  // Local UI states
  const [selectedStaffRole, setSelectedStaffRole] = useState<string>('role-04');
  const [attendanceStatus, setAttendanceStatus] = useState<'present' | 'leave' | 'absent'>('present');
  const [highlightedAttId, setHighlightedAttId] = useState<string | null>(null);
  const [attendanceFlashMsg, setAttendanceFlashMsg] = useState<string>('');

  const [selectedBatchToIssue, setSelectedBatchToIssue] = useState<'lot092' | 'lot104'>('lot092');
  const [issueTargetLine, setIssueTargetLine] = useState<string>('mozzarella-cheese');
  const [batchIssuedMsg, setBatchIssuedMsg] = useState<string>('');

  const [selectedQuote, setSelectedQuote] = useState<'q1' | 'q2' | 'q3' | 'unreg'>('q1');
  const [jobOrderSaved, setJobOrderSaved] = useState<boolean>(false);

  const [cashType, setCashType] = useState<'in' | 'out'>('in');
  const [cashDesc, setCashDesc] = useState<string>('');

  // Draft decision note inputs inside Screen 08 Owners Queue
  const [poNoteDraft, setPoNoteDraft] = useState<string>('');
  const [wpsNoteDraft, setWpsNoteDraft] = useState<string>('');
  const [creditNoteDraft, setCreditNoteDraft] = useState<string>('');
  const [vendorNoteDraft, setVendorNoteDraft] = useState<string>('');
  const [demoResetFlash, setDemoResetFlash] = useState<boolean>(false);

  // Clear local presenter drafts & banners whenever Demo Reset is triggered
  useEffect(() => {
    if (resetNonce === 0) return;
    setIssueBatchQtyStr('1000');
    setCashAmountStr('1250');
    setSelectedStaffRole('role-04');
    setAttendanceStatus('present');
    setHighlightedAttId(null);
    setAttendanceFlashMsg('');
    setSelectedBatchToIssue('lot092');
    setIssueTargetLine('mozzarella-cheese');
    setBatchIssuedMsg('');
    setSelectedQuote('q1');
    setJobOrderSaved(false);
    setCashType('in');
    setCashDesc('');
    setPoNoteDraft('');
    setWpsNoteDraft('');
    setCreditNoteDraft('');
    setVendorNoteDraft('');
    setJumpContext(null);
    setScrapModalOpen(false);
    setDemoResetFlash(true);
    const t = window.setTimeout(() => setDemoResetFlash(false), 2200);
    return () => window.clearTimeout(t);
  }, [resetNonce]);

  // =========================================================
  // PARSED NUMERIC VALUES FOR CALCULATIONS ONLY (NO STICKY 0)
  // =========================================================
  const coldTemp = parseFloat(coldTempStr) || 0;
  const issueBatchQty = parseFloat(issueBatchQtyStr) || 0;
  const prQty = parseFloat(prQtyStr) || 0;
  const prAmount = parseFloat(prAmountStr) || 0;
  const outputQty = parseFloat(outputQtyStr) || 0;
  const salesOrderAmount = parseFloat(salesOrderAmountStr) || 0;
  const cashAmount = parseFloat(cashAmountStr) || 0;

  // =========================================================
  // DERIVED CROSS-DEPARTMENT LIVE CALCULATIONS
  // =========================================================
  const isColdChainSafe = coldTemp >= 2.0 && coldTemp <= 4.0;
  const isFefoLocked = selectedBatchToIssue === 'lot104' && lot092Stock > 0;

  const prExceedsDoaLimit = prAmount > 1000;
  const isUnregisteredVendorBlocked =
    selectedQuote === 'unreg' && vendorStatus !== 'approved';

  const prMaterialNames: Record<string, { ar: string; en: string }> = {
    'milk-powder': { ar: 'حليب مجفف كامل الدسم', en: 'Whole Milk Powder Bulk' },
    'mozzarella-curd': { ar: 'خثارة جبنة موتزاريلا — صافي جولد', en: 'Mozzarella Curd — Safi GOLD' },
    'corn-oil': { ar: 'زيت ذرة نقي خام', en: 'Refined Bulk Corn Oil' },
    'tea-bulk': { ar: 'أوراق شاي سيلاني فاخر', en: 'Ceylon Tea Leaves' },
    'film-rolls': { ar: 'رولات تغليف حراري مطبوعة', en: 'Printed Thermal Packaging Film' },
  };

  const computedScrapPct =
    issuedRawQty > 0 ? Math.max(0, ((issuedRawQty - outputQty) / issuedRawQty) * 100) : 0;
  const isScrapExceeded = computedScrapPct > 1.5;
  const isScrapSubmitBlocked = isScrapExceeded && scrapNote.trim().length < 3;

  const calculatedWeeklyBonus = isScrapExceeded ? 0 : Math.round((1.6 - computedScrapPct) * 90);

  const clientAccounts: Record<
    string,
    { nameAr: string; nameEn: string; limit: number; balance: number; overdueDays: number }
  > = {
    coastal: {
      nameAr: 'شركة التوزيع الساحلي (فواتير متأخرة 60 يوماً)',
      nameEn: 'Coastal Distributors (60-Day Overdue)',
      limit: 5000,
      balance: 5400,
      overdueDays: 60,
    },
    lulu: {
      nameAr: 'مجموعة هايبرماركت لولو',
      nameEn: 'Lulu Hypermarket Group',
      limit: 12000,
      balance: 7850,
      overdueDays: 12,
    },
    sultan: {
      nameAr: 'مركز سلطان',
      nameEn: 'The Sultan Center',
      limit: 10000,
      balance: 6200,
      overdueDays: 18,
    },
    carrefour: {
      nameAr: 'كارفور عُمان',
      nameEn: 'Carrefour Oman',
      limit: 15000,
      balance: 8900,
      overdueDays: 9,
    },
  };
  const currentClient = clientAccounts[selectedClient] || clientAccounts.coastal;
  const projectedExposure = currentClient.balance + salesOrderAmount;
  const isClientNaturallyOverLimit =
    currentClient.overdueDays > 45 || projectedExposure > currentClient.limit;
  const isCreditCleared = creditStatus === 'approved' || creditStatus === 'clear';

  const allQcPassed =
    qcChecks.seal && qcChecks.weight && qcChecks.temperature && qcChecks.organoleptic;

  const isPoVerified = poStatus === 'approved';
  const isThreeWayMatched = isPoVerified && grnVerified && invoiceVerified;

  const totalCashIn = cashEntries.filter((c) => c.type === 'in').reduce((s, c) => s + c.amount, 0);
  const totalCashOut = cashEntries.filter((c) => c.type === 'out').reduce((s, c) => s + c.amount, 0);
  const netCash = totalCashIn - totalCashOut;

  // =========================================================
  // HANDLERS
  // =========================================================
  const appendAudit = (
    actorAr: string,
    actorEn: string,
    actionAr: string,
    actionEn: string,
    status: 'approved' | 'rejected' | 'pending'
  ) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random()}`,
        time: new Date().toTimeString().slice(0, 5),
        actorAr,
        actorEn,
        actionAr,
        actionEn,
        status,
      },
      ...prev,
    ]);
  };

  // 01: HR Attendance
  const staffOptions = [
    { id: 'role-04', ar: 'موظف #04 — مشغل خط الموتزاريلا', en: 'Staff #04 — Mozzarella Line Operator' },
    { id: 'role-05', ar: 'موظف #05 — مشغل خط الحليب المجفف', en: 'Staff #05 — Milk Powder Line Operator' },
    { id: 'role-06', ar: 'موظف #06 — فني التعبئة والتغليف', en: 'Staff #06 — Packaging Technician' },
    { id: 'role-11', ar: 'موظف #11 — مراقب الجودة قبل الشحن', en: 'Staff #11 — Pre-Dispatch QC Officer' },
  ];

  const handleLogAttendance = () => {
    const found = staffOptions.find((s) => s.id === selectedStaffRole);
    const labelAr = found ? found.ar : selectedStaffRole;
    const labelEn = found ? found.en : selectedStaffRole;
    const nowTime = new Date().toTimeString().slice(0, 5);
    const recId = `att-${selectedStaffRole}`;

    setAttendanceRecords((prev) => {
      const filtered = prev.filter((r) => r.id !== recId);
      return [
        {
          id: recId,
          staffRole: labelAr,
          staffRoleEn: labelEn,
          status: attendanceStatus,
          time: nowTime,
        },
        ...filtered,
      ];
    });
    setHighlightedAttId(recId);
    setAttendanceFlashMsg(
      isAr
        ? `تم تسجيل الحركة وتحديث السجل لـ (${labelAr}) ✓`
        : `Attendance logged & updated for (${labelEn}) ✓`
    );
    setTimeout(() => {
      setHighlightedAttId(null);
      setAttendanceFlashMsg('');
    }, 2500);
  };

  // 02: Warehouse Issue -> updates Screen 04 issuedRawQty (Read-Only there) & Screen 07 GRN
  const handleIssueBatch = () => {
    if (isFefoLocked || issueBatchQty <= 0) return;
    if (selectedBatchToIssue === 'lot092') {
      setLot092Stock((prev) => Math.max(0, prev - Math.min(issueBatchQty, prev)));
    } else {
      setLot104Stock((prev) => Math.max(0, prev - Math.min(issueBatchQty, prev)));
    }
    setIssuedRawQty(issueBatchQty);
    setGrnVerified(true);
    setBatchIssuedMsg(
      isAr
        ? `✓ تم صرف ${issueBatchQty.toLocaleString()} كجم لأمر تشغيل #104 وتثبيته (للقراءة فقط) في قسم 04 + توثيق GRN في قسم 07`
        : `✓ Issued ${issueBatchQty.toLocaleString()} kg for JO #104, locked in Dept 04 & marked GRN in Dept 07`
    );
    appendAudit(
      'أمين المستودع (قسم 02)',
      'Warehouse Keeper (Dept 02)',
      `صرف ${issueBatchQty.toLocaleString()} كجم لأمر #104 وتأكيد إذن الاستلام (GRN)`,
      `Issued ${issueBatchQty.toLocaleString()} kg for JO #104 & verified GRN`,
      'approved'
    );
    setTimeout(() => setBatchIssuedMsg(''), 4500);
  };

  // 03: Purchasing Registered 3 Vendors + Unregistered Vendor Option
  const supplierQuotes = [
    {
      id: 'q1' as const,
      vendorAr: 'المورد أ — الجودة للخامات الغذائية (معتمد ✓)',
      vendorEn: 'Vendor A — Quality Ingredients Supply (Approved ✓)',
      unitPrice: 1.8125,
      leadTime: isAr ? 'توريد خلال 3 أيام' : '3-Day Lead Time',
      badge: isAr ? 'أقل عرض مطابق ✓' : 'Lowest Compliant Quote ✓',
    },
    {
      id: 'q2' as const,
      vendorAr: 'المورد ب — الخليج للتوريدات الصناعية (معتمد ✓)',
      vendorEn: 'Vendor B — Gulf Industrial Supplies (Approved ✓)',
      unitPrice: 1.875,
      leadTime: isAr ? 'توريد خلال 5 أيام' : '5-Day Lead Time',
      badge: isAr ? '+3.4% أعلى' : '+3.4% Higher',
    },
    {
      id: 'q3' as const,
      vendorAr: 'المورد ج — المتحدة لمواد الأغذية (معتمد ✓)',
      vendorEn: 'Vendor C — United Food Materials (Approved ✓)',
      unitPrice: 1.95,
      leadTime: isAr ? 'توريد خلال يومين' : '2-Day Lead Time',
      badge: isAr ? '+7.6% أعلى' : '+7.6% Higher',
    },
  ];

  const handleSelectQuote = (qId: 'q1' | 'q2' | 'q3', price: number) => {
    setSelectedQuote(qId);
    setVendorStatus('registered');
    setPrAmountStr(String(Math.round((parseFloat(prQtyStr) || 0) * price)));
    setPoStatus('draft');
    setPaymentApproved(false);
  };

  const handleSelectUnregisteredVendor = () => {
    setSelectedQuote('unreg');
    if (vendorStatus !== 'approved') {
      setVendorStatus('unregistered');
    }
    setPoStatus('draft');
  };

  const handleSubmitVendorApproval = () => {
    setVendorStatus('pending');
    appendAudit(
      'المشتريات (قسم 03)',
      'Purchasing (Dept 03)',
      `طلب تسجيل واعتماد مورد غير مسجل (${unregisteredVendorName}) في شاشة 08`,
      `Requested approval for unregistered vendor (${unregisteredVendorName}) in Screen 08`,
      'pending'
    );
  };

  const handleSubmitPR = () => {
    if (isUnregisteredVendorBlocked) return;
    if (prExceedsDoaLimit) {
      setPoStatus('pending');
      appendAudit(
        'المشتريات (قسم 03)',
        'Purchasing (Dept 03)',
        `رفع طلب شراء فوق السقف (${prAmount.toLocaleString()} ر.ع.) لبوابة DoA`,
        `Submitted over-limit PR (${prAmount.toLocaleString()} OMR) to DoA Gate`,
        'pending'
      );
    } else {
      setPoStatus('approved');
      appendAudit(
        'المشتريات (قسم 03)',
        'Purchasing (Dept 03)',
        `إصدار أمر شراء مباشر (${prAmount.toLocaleString()} ر.ع.) ضمن الصلاحية`,
        `Issued direct PO (${prAmount.toLocaleString()} OMR) within limit`,
        'approved'
      );
    }
  };

  // 04: Save Production Job Order
  const handleSaveJobOrder = () => {
    if (isScrapSubmitBlocked) return;
    setJobOrderSaved(true);
    appendAudit(
      'الإنتاج (قسم 04)',
      'Production (Dept 04)',
      `تسجيل ${batchCode}: إنتاج ${outputQty} كجم من ${issuedRawQty} كجم (هالك ${computedScrapPct.toFixed(1)}%)`,
      `Logged ${batchCode}: ${outputQty} kg output from ${issuedRawQty} kg (${computedScrapPct.toFixed(1)}% scrap)`,
      isScrapExceeded ? 'pending' : 'approved'
    );
    setTimeout(() => setJobOrderSaved(false), 3500);
  };

  // 05: Sales Client & Exception
  const handleSelectClient = (clientKey: string) => {
    setSelectedClient(clientKey);
    const acc = clientAccounts[clientKey];
    const over = acc.overdueDays > 45 || acc.balance + salesOrderAmount > acc.limit;
    setCreditStatus(over ? 'locked' : 'approved');
    if (over) {
      setDispatchIssued(false);
    }
  };

  const handleOrderAmountChange = (valStr: string) => {
    setSalesOrderAmountStr(valStr);
    const val = parseFloat(valStr) || 0;
    const over = currentClient.overdueDays > 45 || currentClient.balance + val > currentClient.limit;
    setCreditStatus(over ? 'locked' : 'approved');
    if (over) {
      setDispatchIssued(false);
    }
  };

  const handleRequestCreditWaiver = () => {
    setCreditStatus('pending');
    appendAudit(
      'المبيعات (قسم 05)',
      'B2B Sales (Dept 05)',
      `رفع طلب استثناء ائتماني للعميل (${currentClient.nameAr}) بقيمة ${salesOrderAmount.toLocaleString()} ر.ع.`,
      `Requested credit exception for (${currentClient.nameEn}) — ${salesOrderAmount.toLocaleString()} OMR`,
      'pending'
    );
  };

  // 06: QC + Dispatch + Auto-create Credit AR Invoice in 07 when delivered
  const toggleQcCheck = (key: 'seal' | 'weight' | 'temperature' | 'organoleptic') => {
    setQcChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!(next.seal && next.weight && next.temperature && next.organoleptic)) {
        setDispatchIssued(false);
      }
      return next;
    });
  };

  const syncDeliveredArInvoice = (isDispatchedNow: boolean, isPodNow: boolean) => {
    if (isDispatchedNow && isPodNow && salesOrderAmount > 0) {
      setArInvoices((prev) => {
        if (prev.some((inv) => inv.id === 'INV-2026-044')) return prev;
        return [
          {
            id: 'INV-2026-044',
            clientAr: currentClient.nameAr,
            clientEn: currentClient.nameEn,
            amount: salesOrderAmount,
            dueInDays: 30,
            sourceTag: '05+06 (POD)',
            collected: false,
          },
          ...prev,
        ];
      });
    }
  };

  const handleIssueDispatchClick = () => {
    const next = !dispatchIssued;
    setDispatchIssued(next);
    syncDeliveredArInvoice(next, podUploaded);
  };

  const handleTogglePodUpload = () => {
    const next = !podUploaded;
    setPodUploaded(next);
    syncDeliveredArInvoice(dispatchIssued, next);
  };

  // 07: Finance Cash, AR Collection, 3-Way Match Disbursement
  const handleAddCashEntry = () => {
    if (cashAmount <= 0) return;
    setCashEntries((prev) => [
      {
        id: `c-${Date.now()}`,
        type: cashType,
        descAr: cashDesc.trim() || (cashType === 'in' ? 'تحصيل مبيعات يومية' : 'مصروف تشغيلي للمصنع'),
        descEn: cashDesc.trim() || (cashType === 'in' ? 'Daily Sales Collection' : 'Factory Operating Expense'),
        amount: cashAmount,
        time: new Date().toTimeString().slice(0, 5),
      },
      ...prev,
    ]);
    setCashDesc('');
  };

  const handleToggleArInvoiceCollection = (invId: string) => {
    const target = arInvoices.find((i) => i.id === invId);
    if (!target) return;
    const linkedCashId = `c-ar-${target.id}`;

    if (target.collected) {
      // Revert collected invoice back to unpaid and reverse its Cash In entry
      setArInvoices((prev) => prev.map((i) => (i.id === invId ? { ...i, collected: false } : i)));
      setCashEntries((prev) => prev.filter((c) => c.id !== linkedCashId));
      appendAudit(
        'المالية والحسابات (قسم 07)',
        'Finance (Dept 07)',
        `تراجع عن تحصيل الفاتورة الآجلة ${target.id} (-${target.amount.toLocaleString()} ر.ع. من النقدية)`,
        `Reverted AR Invoice ${target.id} collection (-${target.amount.toLocaleString()} OMR Cash In)`,
        'pending'
      );
      return;
    }

    setArInvoices((prev) => prev.map((i) => (i.id === invId ? { ...i, collected: true } : i)));
    setCashEntries((prev) => [
      {
        id: linkedCashId,
        type: 'in',
        descAr: `تحصيل فاتورة آجلة ${target.id} (${target.clientAr})`,
        descEn: `Collected AR Invoice ${target.id} (${target.clientEn})`,
        amount: target.amount,
        time: new Date().toTimeString().slice(0, 5),
      },
      ...prev.filter((c) => c.id !== linkedCashId),
    ]);
    appendAudit(
      'المالية والحسابات (قسم 07)',
      'Finance (Dept 07)',
      `تحصيل ذمم آجلة للفاتورة ${target.id} (+${target.amount.toLocaleString()} ر.ع. نقدية واردة)`,
      `Collected AR Invoice ${target.id} (+${target.amount.toLocaleString()} OMR Cash In)`,
      'approved'
    );
  };

  const handleApproveVendorPayment = () => {
    if (!isThreeWayMatched || paymentApproved) return;
    setPaymentApproved(true);
    setCashEntries((prev) => [
      {
        id: `c-pay-${Date.now()}`,
        type: 'out',
        descAr: `صرف فاتورة مورد (#PR-2026-108 — مطابقة ثلاثية 100%)`,
        descEn: `Supplier Payment (#PR-2026-108 — 3-Way Matched)`,
        amount: prAmount,
        time: new Date().toTimeString().slice(0, 5),
      },
      ...prev,
    ]);
    appendAudit(
      'المالية والحسابات (قسم 07)',
      'Finance (Dept 07)',
      `اعتماد صرف ${prAmount.toLocaleString()} ر.ع. بعد استيفاء المطابقة الثلاثية (PO + GRN + الفاتورة)`,
      `Approved payment of ${prAmount.toLocaleString()} OMR after complete 3-Way Match`,
      'approved'
    );
  };

  // 08: Owners Approval Handlers WITH Mandatory Decision Note Support
  const handleApprovePOFromOwners = () => {
    setPoStatus('approved');
    setPoDecisionNote(poNoteDraft.trim());
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `اعتماد أمر الشراء (#PR-2026-108 — ${prAmount.toLocaleString()} ر.ع.)${poNoteDraft.trim() ? ` · ملاحظة: ${poNoteDraft.trim()}` : ''}`,
      `Approved PO (#PR-2026-108 — ${prAmount.toLocaleString()} OMR)${poNoteDraft.trim() ? ` · Note: ${poNoteDraft.trim()}` : ''}`,
      'approved'
    );
    setPoNoteDraft('');
  };

  const handleRejectPOFromOwners = () => {
    const reason = poNoteDraft.trim() || (isAr ? 'مراجعة عروض أسعار بديلة قبل التعميد' : 'Review alternative quotes before PO issuance');
    setPoStatus('rejected');
    setPoDecisionNote(reason);
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `رفض أمر الشراء (#PR-2026-108) · السبب: ${reason}`,
      `Rejected PO (#PR-2026-108) · Reason: ${reason}`,
      'rejected'
    );
    setPoNoteDraft('');
  };

  const handleApproveVendorFromOwners = () => {
    setVendorStatus('approved');
    setVendorDecisionNote(vendorNoteDraft.trim());
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `اعتماد وتسجيل المورد (${unregisteredVendorName}) في القائمة المعتمدة لقسم 03`,
      `Approved & registered vendor (${unregisteredVendorName}) for Dept 03`,
      'approved'
    );
    setVendorNoteDraft('');
  };

  const handleRejectVendorFromOwners = () => {
    const reason = vendorNoteDraft.trim() || (isAr ? 'لا يستوفي شروط الجودة والسجل التجاري' : 'Does not meet quality & vendor requirements');
    setVendorStatus('rejected');
    setVendorDecisionNote(reason);
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `رفض اعتماد المورد (${unregisteredVendorName}) · السبب: ${reason}`,
      `Rejected vendor (${unregisteredVendorName}) · Reason: ${reason}`,
      'rejected'
    );
    setVendorNoteDraft('');
  };

  const handleApproveWpsFromOwners = () => {
    setPayrollStatus('approved');
    setPayrollDecisionNote(wpsNoteDraft.trim());
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `اعتماد كشف الرواتب WPS (+${calculatedWeeklyBonus} ر.ع. حافز)${wpsNoteDraft.trim() ? ` · ملاحظة: ${wpsNoteDraft.trim()}` : ''}`,
      `Approved WPS Payroll (+${calculatedWeeklyBonus} OMR bonus)${wpsNoteDraft.trim() ? ` · Note: ${wpsNoteDraft.trim()}` : ''}`,
      'approved'
    );
    setWpsNoteDraft('');
  };

  const handleRejectWpsFromOwners = () => {
    const reason = wpsNoteDraft.trim() || (isAr ? 'يرجى مطابقة سجل الحضور والخصومات قبل الرفع' : 'Verify attendance deductions before resubmission');
    setPayrollStatus('rejected');
    setPayrollDecisionNote(reason);
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `رفض وإعادة كشف الرواتب WPS · السبب: ${reason}`,
      `Returned WPS Payroll · Reason: ${reason}`,
      'rejected'
    );
    setWpsNoteDraft('');
  };

  const handleApproveCreditFromOwners = () => {
    setCreditStatus('approved');
    setCreditDecisionNote(creditNoteDraft.trim());
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `اعتماد استثناء ائتمان (${currentClient.nameAr})${creditNoteDraft.trim() ? ` · ملاحظة: ${creditNoteDraft.trim()}` : ''}`,
      `Approved credit waiver (${currentClient.nameEn})${creditNoteDraft.trim() ? ` · Note: ${creditNoteDraft.trim()}` : ''}`,
      'approved'
    );
    setCreditNoteDraft('');
  };

  const handleRejectCreditFromOwners = () => {
    const reason = creditNoteDraft.trim() || (isAr ? 'يلزم تحصيل 50% من المديونية السابقة أولاً' : 'Collect 50% of overdue balance first');
    setCreditStatus('rejected');
    setCreditDecisionNote(reason);
    appendAudit(
      'الملاك والمدير العام (قسم 08)',
      'Owners & GM (Dept 08)',
      `رفض الاستثناء الائتماني (${currentClient.nameAr}) · السبب: ${reason}`,
      `Rejected credit waiver (${currentClient.nameEn}) · Reason: ${reason}`,
      'rejected'
    );
    setCreditNoteDraft('');
  };

  // =========================================================
  // STRICT 1-TO-1 ORDER (01 -> 08)
  // =========================================================
  const roleTabs = [
    { id: 'hr' as RoleTab, num: '01', title: isAr ? '01 · الموارد البشرية' : '01 · HR & Attendance', icon: Users, badge: isAr ? 'WPS والحضور' : 'WPS & Bonus' },
    { id: 'inventory' as RoleTab, num: '02', title: isAr ? '02 · المخزون والتبريد' : '02 · Warehouse', icon: Warehouse, badge: isAr ? 'FEFO + 2-4°C' : 'FEFO & Cold' },
    { id: 'purchasing' as RoleTab, num: '03', title: isAr ? '03 · المشتريات والموردين' : '03 · Purchasing', icon: ShoppingCart, badge: isAr ? 'قفل 1,000 ر.ع.' : '1K OMR Gate' },
    { id: 'production' as RoleTab, num: '04', title: isAr ? '04 · الإنتاج والهالك' : '04 · Production', icon: Factory, badge: isAr ? 'سقف 1.5%' : '1.5% Cap' },
    { id: 'sales' as RoleTab, num: '05', title: isAr ? '05 · المبيعات والعملاء' : '05 · B2B Sales', icon: Briefcase, badge: isAr ? 'قفل الائتمان' : 'Credit Lock' },
    { id: 'qc' as RoleTab, num: '06', title: isAr ? '06 · الجودة والتسليم' : '06 · QC & Delivery', icon: Truck, badge: isAr ? 'الإفراج الفني' : 'QC & POD' },
    { id: 'accounting' as RoleTab, num: '07', title: isAr ? '07 · المالية والحسابات' : '07 · Finance', icon: Calculator, badge: isAr ? 'الذمم والمطابقة' : 'AR & 3-Way' },
    { id: 'owners' as RoleTab, num: '08', title: isAr ? '08 · الملاك والمدير العام' : '08 · Owners & GM', icon: Crown, badge: isAr ? 'الرادار وDoA' : 'Radar & DoA' },
  ];

  const activeTabIndex = roleTabs.findIndex((t) => t.id === activeTab);
  const currentTabInfo = roleTabs[activeTabIndex] || roleTabs[0];
  const hasPrevTab = activeTabIndex > 0;
  const hasNextTab = activeTabIndex < roleTabs.length - 1;

  const BackIcon = isAr ? CornerUpRight : CornerUpLeft;
  const PrevArrowIcon = isAr ? ChevronRight : ChevronLeft;
  const NextArrowIcon = isAr ? ChevronLeft : ChevronRight;

  // Compute LIVE Radar Pills dynamically from shared states
  const radarPills = [
    {
      dept: 'production' as RoleTab,
      opensScrapModal: true,
      text: isScrapExceeded
        ? isAr
          ? `الإنتاج: تنبيه هالك ${computedScrapPct.toFixed(1)}% (> 1.5%) 🔴`
          : `Production: Scrap Alert ${computedScrapPct.toFixed(1)}% (> 1.5%) 🔴`
        : isAr
        ? `الإنتاج: 5 خطوط منضبطة · الهالك ${computedScrapPct.toFixed(1)}% 🟢`
        : `Production: 5 lines OK · Scrap ${computedScrapPct.toFixed(1)}% 🟢`,
      tone: isScrapExceeded
        ? 'border-rose-500/70 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200'
        : 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200',
    },
    {
      dept: 'inventory' as RoleTab,
      opensScrapModal: false,
      text: !isColdChainSafe
        ? isAr
          ? `المخزون: ثلاجة الموتزاريلا ${coldTemp.toFixed(1)}°C (خارج النطاق!) 🔴`
          : `Inventory: Cold room ${coldTemp.toFixed(1)}°C (ALARM!) 🔴`
        : isAr
        ? `المخزون: ثلاجة الموتزاريلا ${coldTemp.toFixed(1)}°C 🟢`
        : `Inventory: Mozzarella cold room ${coldTemp.toFixed(1)}°C 🟢`,
      tone: !isColdChainSafe
        ? 'border-rose-500/70 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200'
        : 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200',
    },
    {
      dept: 'purchasing' as RoleTab,
      opensScrapModal: false,
      text:
        vendorStatus === 'pending'
          ? isAr
            ? `المشتريات: طلب اعتماد مورد جديد 🟡`
            : `Purchasing: New Vendor Approval Pending 🟡`
          : poStatus === 'approved'
          ? isAr
            ? `المشتريات: PO معتمد (${prAmount.toLocaleString()} ر.ع.) 🟢`
            : `Purchasing: PO Approved (${prAmount.toLocaleString()} OMR) 🟢`
          : poStatus === 'rejected'
          ? isAr
            ? `المشتريات: طلب شراء مرفوض 🔴`
            : `Purchasing: PO Rejected 🔴`
          : poStatus === 'pending'
          ? isAr
            ? `المشتريات: طلب فوق السقف ${prAmount.toLocaleString()} ر.ع. 🟡`
            : `Purchasing: Pending DoA ${prAmount.toLocaleString()} OMR 🟡`
          : isAr
          ? `المشتريات: طلب مسودة (${prAmount.toLocaleString()} ر.ع.) 🟡`
          : `Purchasing: Draft PR (${prAmount.toLocaleString()} OMR) 🟡`,
      tone:
        poStatus === 'approved' && vendorStatus !== 'pending'
          ? 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
          : poStatus === 'rejected'
          ? 'border-rose-500/70 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200'
          : 'border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200',
    },
    {
      dept: 'sales' as RoleTab,
      opensScrapModal: false,
      text: isCreditCleared
        ? isAr
          ? `المبيعات: الائتمان معتمد والطلبات سالكة 🟢`
          : `Sales: Credit Cleared 🟢`
        : creditStatus === 'pending'
        ? isAr
          ? `المبيعات: استثناء ائتمان بانتظار الإدارة 🟡`
          : `Sales: Credit Waiver Pending 🟡`
        : isAr
        ? `المبيعات: طلبية موقوفة (قفل ائتمان) 🔴`
        : `Sales: Order Blocked (Credit Lock) 🔴`,
      tone: isCreditCleared
        ? 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
        : creditStatus === 'pending'
        ? 'border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200'
        : 'border-rose-500/70 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200',
    },
    {
      dept: 'qc' as RoleTab,
      opensScrapModal: false,
      text:
        dispatchIssued && podUploaded
          ? isAr
            ? `الجودة والتسليم: تم التسليم وإرسال الفاتورة 🟢`
            : `QC & Delivery: Delivered + POD Sent 🟢`
          : allQcPassed && !isCreditCleared
          ? isAr
            ? `الجودة: سليم وموقوف على ائتمان 05 🟡`
            : `QC: Passed — Blocked by Dept 05 Credit 🟡`
          : allQcPassed
          ? isAr
            ? `الجودة: 4 دفعات معتمدة وجاهزة للشحن 🟢`
            : `QC: All Checks Passed — Ready 🟢`
          : isAr
          ? `الجودة: بانتظار استيفاء بند فحص 🟡`
          : `QC: Awaiting Inspection Check 🟡`,
      tone:
        (dispatchIssued && podUploaded) || (allQcPassed && isCreditCleared)
          ? 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
          : 'border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200',
    },
    {
      dept: 'accounting' as RoleTab,
      opensScrapModal: false,
      text: paymentApproved
        ? isAr
          ? `المالية: تم اعتماد الصرف (3-Way Match 100%) 🟢`
          : `Finance: Payment Approved (3-Way Match) 🟢`
        : isThreeWayMatched
        ? isAr
          ? `المالية: مطابقة ثلاثية مكتملة — جاهز للصرف 🟢`
          : `Finance: 3-Way Match Ready 🟢`
        : isAr
        ? `المالية: مطابقة ثلاثية غير مكتملة 🟡`
        : `Finance: 3-Way Match Incomplete 🟡`,
      tone:
        paymentApproved || isThreeWayMatched
          ? 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
          : 'border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200',
    },
    {
      dept: 'hr' as RoleTab,
      opensScrapModal: false,
      text:
        payrollStatus === 'pending'
          ? isAr
            ? `الموارد البشرية: كشف WPS بانتظار الاعتماد 🟡`
            : `HR: WPS Payroll Pending Sign-off 🟡`
          : isScrapExceeded
          ? isAr
            ? `الموارد البشرية: حافز الهالك موقوف (> 1.5%) 🟡`
            : `HR: Scrap Bonus Suspended (> 1.5%) 🟡`
          : payrollStatus === 'approved'
          ? isAr
            ? `الموارد البشرية: WPS معتمد · تنبيه إقامة 25 يوم 🟢`
            : `HR: WPS Approved · Visa Monitor 🟢`
          : isAr
          ? `الموارد البشرية: تنبيه إقامة خلال 25 يوم 🟡`
          : `HR: Visa Alert in 25 Days 🟡`,
      tone:
        payrollStatus === 'approved' && !isScrapExceeded
          ? 'border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200'
          : 'border-amber-400/60 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200',
    },
  ];

  const isGlowTarget = (tab: RoleTab) => Boolean(jumpContext?.targetTab === tab && jumpContext.glowing);
  const glowAmberCls = 'ring-2 ring-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.35)]';
  const glowMintCls = 'ring-2 ring-[#36ECDE] shadow-[0_0_24px_rgba(54,236,222,0.38)]';

  const pendingCount =
    (payrollStatus === 'pending' ? 1 : 0) +
    (poStatus === 'pending' ? 1 : 0) +
    (creditStatus === 'pending' ? 1 : 0) +
    (vendorStatus === 'pending' ? 1 : 0);

  // =========================================================
  // PINNED TOP CROSS-DEPARTMENT BANNER
  // =========================================================
  const renderPinnedTopBanner = () => {
    if (activeTab === 'owners') {
      if (pendingCount > 0) {
        return (
          <div
            className={`mb-5 p-4 rounded-xl border-2 border-amber-400/80 ${
              isDark ? 'bg-amber-500/15 text-white' : 'bg-[#FEF3C7] text-[#92400E]'
            } ${isGlowTarget('owners') ? glowAmberCls : ''}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                <h4 className="text-xs sm:text-sm font-extrabold font-arabic-heading">
                  {isAr
                    ? `تنبيه وارد للملاك والمدير العام — (${pendingCount}) طلب اعتماد معلّق يتطلب قراراً فورياً:`
                    : `Incoming Executive Attention — (${pendingCount}) Pending Approval(s) Requiring Decision:`}
                </h4>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-amber-400 text-[#00203F]">
                {isAr ? 'معلّق الآن' : 'ACTION REQUIRED'}
              </span>
            </div>

            <div className="space-y-2.5">
              {payrollStatus === 'pending' && (
                <div
                  className={`p-3 rounded-lg border space-y-2 ${
                    isDark ? 'bg-[#001529] border-amber-400/40' : 'bg-white border-amber-300'
                  } ${isGlowTarget('owners') && jumpContext?.sourceTab === 'hr' ? glowMintCls : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded me-2">01 · HR</span>
                      <span className="font-bold">
                        {isAr
                          ? `كشف الرواتب وحوافز الهالك (#WPS-2026-W48) — ${(4850 + calculatedWeeklyBonus).toLocaleString()} ر.ع.`
                          : `WPS Payroll & Bonus (#WPS-2026-W48) — ${(4850 + calculatedWeeklyBonus).toLocaleString()} OMR`}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={wpsNoteDraft}
                      onChange={(e) => setWpsNoteDraft(e.target.value)}
                      placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                      className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleApproveWpsFromOwners}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}
                      >
                        {isAr ? 'اعتماد ✓' : 'Approve ✓'}
                      </button>
                      <button
                        onClick={handleRejectWpsFromOwners}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                      >
                        {isAr ? 'رفض ✕' : 'Reject ✕'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {poStatus === 'pending' && (
                <div
                  className={`p-3 rounded-lg border space-y-2 ${
                    isDark ? 'bg-[#001529] border-amber-400/40' : 'bg-white border-amber-300'
                  } ${isGlowTarget('owners') && jumpContext?.sourceTab === 'purchasing' ? glowMintCls : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded me-2">03 · DoA</span>
                      <span className="font-bold">
                        {isAr
                          ? `طلب شراء فوق السقف (#PR-2026-108) — ${prAmount.toLocaleString()} ر.ع.`
                          : `Over-Limit PR (#PR-2026-108) — ${prAmount.toLocaleString()} OMR`}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={poNoteDraft}
                      onChange={(e) => setPoNoteDraft(e.target.value)}
                      placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                      className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleApprovePOFromOwners}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}
                      >
                        {isAr ? 'اعتماد PO ✓' : 'Approve PO ✓'}
                      </button>
                      <button
                        onClick={handleRejectPOFromOwners}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                      >
                        {isAr ? 'رفض ✕' : 'Reject ✕'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {vendorStatus === 'pending' && (
                <div
                  className={`p-3 rounded-lg border space-y-2 ${
                    isDark ? 'bg-[#001529] border-amber-400/40' : 'bg-white border-amber-300'
                  } ${isGlowTarget('owners') && jumpContext?.sourceTab === 'purchasing' ? glowMintCls : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded me-2">03 · Vendor</span>
                      <span className="font-bold">
                        {isAr
                          ? `طلب اعتماد مورد غير مسجل: ${unregisteredVendorName}`
                          : `Unregistered Vendor Approval: ${unregisteredVendorName}`}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={vendorNoteDraft}
                      onChange={(e) => setVendorNoteDraft(e.target.value)}
                      placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                      className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleApproveVendorFromOwners}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}
                      >
                        {isAr ? 'اعتماد المورد ✓' : 'Approve Vendor ✓'}
                      </button>
                      <button
                        onClick={handleRejectVendorFromOwners}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                      >
                        {isAr ? 'رفض ✕' : 'Reject ✕'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {creditStatus === 'pending' && (
                <div
                  className={`p-3 rounded-lg border space-y-2 ${
                    isDark ? 'bg-[#001529] border-amber-400/40' : 'bg-white border-amber-300'
                  } ${isGlowTarget('owners') && jumpContext?.sourceTab === 'sales' ? glowMintCls : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded me-2">05 · CRM</span>
                      <span className="font-bold">
                        {isAr
                          ? `طلب استثناء ائتماني (${currentClient.nameAr}) — ${salesOrderAmount.toLocaleString()} ر.ع.`
                          : `Credit Exception (${currentClient.nameEn}) — ${salesOrderAmount.toLocaleString()} OMR`}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={creditNoteDraft}
                      onChange={(e) => setCreditNoteDraft(e.target.value)}
                      placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                      className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleApproveCreditFromOwners}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}
                      >
                        {isAr ? 'اعتماد الاستثناء ✓' : 'Approve Waiver ✓'}
                      </button>
                      <button
                        onClick={handleRejectCreditFromOwners}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
                      >
                        {isAr ? 'رفض ✕' : 'Reject ✕'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      }

      if (isGlowTarget('owners')) {
        return (
          <div className={`mb-5 p-3.5 rounded-xl border text-xs font-bold ${accentSoftBoxCls} ${glowMintCls}`}>
            {isAr
              ? '✓ تم تحديث رادار الملاك والمؤشرات اللحظية من القسم المرتبط.'
              : '✓ Owners Live Radar & KPIs synced from linked department.'}
          </div>
        );
      }
      return null;
    }

    if (activeTab === 'sales') {
      if (creditStatus === 'locked') {
        const fromQc = jumpContext?.sourceTab === 'qc';
        return (
          <div
            className={`mb-5 p-4 rounded-xl border-2 border-rose-500/80 ${
              isDark ? 'bg-rose-600/20 text-rose-100' : 'bg-rose-50 text-rose-950'
            } flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isGlowTarget('sales') ? glowAmberCls : ''}`}
          >
            <div className="flex items-start gap-2.5 text-xs">
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold block">
                  {fromQc
                    ? isAr
                      ? '⛔ تنبيه وارد من قسم 06 (الجودة والشحن): الشحنة موقوفة بسبب قفل الائتمان في هذه الشاشة!'
                      : '⛔ Incoming Alert from Dept 06 (QC): Dispatch Blocked by Credit Lock Here!'
                    : isAr
                    ? `⛔ قفل الائتمان مفعل على الحساب (${currentClient.nameAr})`
                    : `⛔ Credit Lock Active on Account (${currentClient.nameEn})`}
                </span>
                <span className="opacity-85">
                  {isAr
                    ? 'ارفع طلب الاستثناء لإدارة المصنع (شاشة 08) أو اختر عميلاً ملتزماً لإتاحة الشحن.'
                    : 'Submit a credit exception to Owners (Screen 08) or select an in-limit account to clear dispatch.'}
                </span>
              </div>
            </div>
            <button
              onClick={handleRequestCreditWaiver}
              className="shrink-0 px-4 py-2 rounded-lg text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-[#00203F] cursor-pointer"
            >
              {isAr ? 'رفع طلب استثناء للإدارة' : 'Request Management Waiver'}
            </button>
          </div>
        );
      }
      if ((creditStatus === 'approved' || creditStatus === 'rejected') && (isGlowTarget('sales') || creditDecisionNote)) {
        return (
          <div
            className={`mb-5 p-3.5 rounded-xl border text-xs font-bold ${
              creditStatus === 'approved'
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-rose-500 bg-rose-600/20 text-rose-200'
            } ${isGlowTarget('sales') ? glowMintCls : ''}`}
          >
            <div>
              {creditStatus === 'approved'
                ? isAr
                  ? '✅ قرار الإدارة (قسم 08): تم اعتماد الائتمان — الشحنة متاحة الآن في قسم 06'
                  : '✅ Decision from Dept 08: Credit Approved — Dispatch Cleared in Dept 06'
                : isAr
                ? '✕ قرار الإدارة (قسم 08): تم رفض الاستثناء الائتماني'
                : '✕ Decision from Dept 08: Credit Exception Rejected'}
            </div>
            {creditDecisionNote && (
              <div className="mt-1 opacity-90">
                {isAr ? `ملاحظة الملاك: «${creditDecisionNote}»` : `Owner Note: "${creditDecisionNote}"`}
              </div>
            )}
          </div>
        );
      }
    }

    if (activeTab === 'accounting') {
      const incomingFromQc = jumpContext?.targetTab === 'accounting' && jumpContext.sourceTab === 'qc';
      if ((dispatchIssued && podUploaded) || !isThreeWayMatched || isGlowTarget('accounting')) {
        return (
          <div
            className={`mb-5 p-4 rounded-xl border ${
              isThreeWayMatched
                ? isDark
                  ? 'border-emerald-500 bg-emerald-500/15'
                  : 'border-emerald-600 bg-emerald-50 text-emerald-900'
                : incomingFromQc
                ? accentSoftBoxCls
                : isDark
                ? 'border-amber-400/60 bg-amber-500/10'
                : 'border-amber-500/60 bg-[#FEF3C7] text-[#92400E]'
            } flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              isGlowTarget('accounting') ? glowMintCls : ''
            }`}
          >
            <div className="text-xs font-extrabold">
              {incomingFromQc || (dispatchIssued && podUploaded)
                ? isAr
                  ? '📥 فاتورة تسليم آجلة موثقة بـ POD واردة من قسم 06 — أُدرجت في جدول الذمم المدينة (AR) أدناه'
                  : '📥 Credit POD Invoice Synced from Dept 06 — Added to AR Collections Table Below'
                : isThreeWayMatched
                ? isAr
                  ? '✅ المطابقة الثلاثية (PO + GRN + الفاتورة الضريبية) مكتملة بنسبة 100%'
                  : '✅ 3-Way Match (PO + GRN + Tax Invoice) 100% Complete'
                : isAr
                ? `⏳ تنبيه المطابقة الثلاثية (#PR-2026-108): مكتمل (${[isPoVerified, grnVerified, invoiceVerified].filter(Boolean).length}/3) — الصرف مقفل`
                : `⏳ Live 3-Way Match (#PR-2026-108): (${[isPoVerified, grnVerified, invoiceVerified].filter(Boolean).length}/3) Verified — Payment Locked`}
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {!isPoVerified && (
                <button
                  onClick={() => triggerCrossJump(poStatus === 'pending' ? 'owners' : 'purchasing')}
                  className="px-3 py-1.5 rounded-lg bg-[#00203F] text-[#36ECDE] text-xs font-bold cursor-pointer border border-[#36ECDE]/40"
                >
                  {poStatus === 'pending' ? (isAr ? 'اعتماد PO في 08' : 'Approve PO in 08') : (isAr ? 'إصدار PO في 03' : 'Open Dept 03')}
                </button>
              )}
              {!grnVerified && (
                <button
                  onClick={() => triggerCrossJump('inventory')}
                  className="px-3 py-1.5 rounded-lg bg-[#00203F] text-[#36ECDE] text-xs font-bold cursor-pointer border border-[#36ECDE]/40"
                >
                  {isAr ? 'تأكيد GRN في 02' : 'Confirm GRN in 02'}
                </button>
              )}
            </div>
          </div>
        );
      }
    }

    if (activeTab === 'hr') {
      if (isScrapExceeded || payrollStatus === 'approved' || payrollStatus === 'rejected' || isGlowTarget('hr')) {
        return (
          <div
            className={`mb-5 p-3.5 rounded-xl border text-xs font-bold space-y-1 ${
              payrollStatus === 'rejected' || isScrapExceeded
                ? 'border-rose-500 bg-rose-600/20 text-rose-200'
                : payrollStatus === 'approved'
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : amberSoftBoxCls
            } ${isGlowTarget('hr') ? glowMintCls : ''}`}
          >
            <div>
              {payrollStatus === 'approved'
                ? isAr
                  ? '✅ قرار الإدارة (قسم 08): تم اعتماد كشف الرواتب (WPS) وفتح ملف التحويل البنكي!'
                  : '✅ Decision from Dept 08: WPS Payroll Approved & Bank File Unlocked!'
                : payrollStatus === 'rejected'
                ? isAr
                  ? '✕ قرار الإدارة (قسم 08): تم رفض وإعادة كشف الرواتب للمراجعة'
                  : '✕ Decision from Dept 08: WPS Payroll Rejected / Returned'
                : isScrapExceeded
                ? isAr
                  ? `⚠️ إشعار تلقائي من الإنتاج (قسم 04): تجاوز الهالك (${computedScrapPct.toFixed(1)}%) أدى لإيقاف الحافز الأسبوعي`
                  : `⚠️ Auto-Sync from Production (Dept 04): Scrap (${computedScrapPct.toFixed(1)}%) > 1.5% suspended weekly bonus`
                : isAr
                ? '🔔 متابعة الموارد البشرية والامتثال لـ 11 موظفاً.'
                : '🔔 HR Compliance & Payroll Tracking for 11 Staff.'}
            </div>
            {payrollDecisionNote && (
              <div className="opacity-95">
                {isAr ? `ملاحظة الملاك: «${payrollDecisionNote}»` : `Owner Note: "${payrollDecisionNote}"`}
              </div>
            )}
          </div>
        );
      }
    }

    if (activeTab === 'purchasing' && (poDecisionNote || vendorDecisionNote || isGlowTarget('purchasing'))) {
      return (
        <div
          className={`mb-5 p-3.5 rounded-xl border text-xs font-bold space-y-1 ${
            poStatus === 'rejected' || vendorStatus === 'rejected'
              ? 'border-rose-500 bg-rose-600/20 text-rose-200'
              : accentSoftBoxCls
          } ${isGlowTarget('purchasing') ? glowMintCls : ''}`}
        >
          <div>
            {poStatus === 'approved'
              ? isAr
                ? '✅ قرار الملاك (قسم 08): تم اعتماد طلب الشراء وإتاحته في قسم 07'
                : '✅ Owners Decision (Dept 08): PO Approved & Synced to Dept 07'
              : poStatus === 'rejected'
              ? isAr
                ? '✕ قرار الملاك (قسم 08): تم رفض طلب الشراء'
                : '✕ Owners Decision (Dept 08): PO Rejected'
              : vendorStatus === 'approved'
              ? isAr
                ? `✅ قرار الملاك: تم اعتماد تسجيل المورد (${unregisteredVendorName}) في القائمة المعتمدة`
                : `✅ Owners Decision: Vendor (${unregisteredVendorName}) Approved`
              : vendorStatus === 'rejected'
              ? isAr
                ? `✕ قرار الملاك: تم رفض اعتماد المورد (${unregisteredVendorName})`
                : `✕ Owners Decision: Vendor (${unregisteredVendorName}) Rejected`
              : isAr
              ? '📋 متابعة المشتريات وطلبات الشراء'
              : '📋 Purchasing & Approved Vendor Controls'}
          </div>
          {(poDecisionNote || vendorDecisionNote) && (
            <div className="opacity-95">
              {isAr
                ? `ملاحظة الإدارة: «${poDecisionNote || vendorDecisionNote}»`
                : `Management Note: "${poDecisionNote || vendorDecisionNote}"`}
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'production' && grnVerified) {
      return (
        <div className={`mb-5 p-3.5 rounded-xl border text-xs font-bold ${accentSoftBoxCls}`}>
          {isAr
            ? `🔒 خط الأساس المقفل من المخزن (قسم 02): تم استلام ${issuedRawQty.toLocaleString()} كجم لأمر التشغيل #104 (غير قابل للتعديل)`
            : `🔒 Read-Only Baseline from Warehouse (Dept 02): ${issuedRawQty.toLocaleString()} kg issued for JO #104`}
        </div>
      );
    }

    if (activeTab === 'qc' && (isGlowTarget('qc') || (allQcPassed && !isCreditCleared) || isCreditCleared)) {
      return (
        <div
          className={`mb-5 p-3.5 rounded-xl border text-xs font-bold ${
            !isCreditCleared && allQcPassed
              ? 'border-rose-500 bg-rose-600/20 text-rose-200'
              : isCreditCleared
              ? isDark
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                : 'border-emerald-600 bg-emerald-50 text-emerald-900'
              : isDark
              ? 'border-amber-400/60 bg-amber-500/10 text-amber-200'
              : 'border-amber-500/60 bg-[#FEF3C7] text-[#92400E]'
          } ${isGlowTarget('qc') ? glowMintCls : ''}`}
        >
          {!isCreditCleared && allQcPassed
            ? isAr
              ? '⛔ الفحص الفني سليم لكن الشحنة موقوفة (قفل الائتمان في قسم 05)'
              : '⛔ Technical QC Passed — Shipment Blocked by Credit Lock in Dept 05'
            : isCreditCleared
            ? isAr
              ? '✅ الائتمان معتمد (من قسم 05/08) — الشحنة متاحة للإفراج الفني والشحن'
              : '✅ Credit Cleared (Dept 05/08) — Shipment Eligible for QC Release'
            : isAr
            ? '⏳ بانتظار استكمال فحوصات الجودة الأربعة وقفل الائتمان'
            : '⏳ Awaiting 4 QC Checks & Credit Clearance'}
        </div>
      );
    }

    if (activeTab === 'inventory' && isGlowTarget('inventory')) {
      return (
        <div className={`mb-5 p-3.5 rounded-xl border text-xs font-bold ${accentSoftBoxCls} ${glowMintCls}`}>
          {isAr
            ? '📋 طلب وارد من قسم 07 (المالية): يرجى صرف/توثيق إذن المخزن (GRN) لإكمال المطابقة الثلاثية'
            : '📋 Request from Dept 07 (Finance): Issue Stock / Verify GRN to Complete 3-Way Match'}
        </div>
      );
    }

    return null;
  };

  return (
    <section
      id="simulator"
      className={`py-16 sm:py-24 border-b relative ${
        isDark ? 'bg-[#001529] border-white/10 text-white' : 'bg-white border-[#E6E9EC] text-[#2F2F2F]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 shadow-sm border ${
              isDark
                ? 'bg-[#00203F] text-[#36ECDE] border-white/10 shadow-[0_0_12px_rgba(54,236,222,0.15)]'
                : 'bg-[#00203F] text-[#36ECDE] border-[#00203F]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#36ECDE]" />
            <span>
              {isAr
                ? 'شاشات النظام الحية — 8 إدارات = 8 محطات = 8 شاشات حية'
                : 'Live System Screens — 8 Departments = 8 Stops = 8 Live Screens'}
            </span>
          </div>
          <h2 className={`text-2xl sm:text-4xl font-extrabold leading-tight mb-4 font-arabic-heading text-balance ${headingCls}`}>
            {isAr ? (
              <>
                شاشات النظام الحية المترابطة
                <br />
                <span className="whitespace-nowrap inline-block">
                  <span dir="ltr" className="inline-block">(01–08)</span>:
                </span>{' '}
                فصل صلاحيات وحوكمة مشتركة
              </>
            ) : (
              'Interconnected Live System Screens (01–08): Strict Segregation & Shared Governance'
            )}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
            {isAr
              ? 'جميع الشاشات الثماني مرتبطة ببعضها لحظياً بصلاحيات مقفلة: لا يستطيع أي قسم تعديل أرقام قسم آخر، وكل اعتماد أو تنبيه يظهر مباشرة لدى الجهة المعنية ولوحة الملاك.'
              : 'All 8 department screens share live operational state with strict role segregation: no department can alter another’s numbers, and approvals propagate instantly.'}
          </p>
        </div>

        {/* 8-TAB INTERACTIVE BAR (01 -> 08) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2 pb-3 mb-6">
          {roleTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const hasPendingBadge =
              (tab.id === 'owners' && pendingCount > 0) ||
              (tab.id === 'hr' && payrollStatus === 'pending') ||
              (tab.id === 'purchasing' && (poStatus === 'pending' || vendorStatus === 'pending')) ||
              (tab.id === 'sales' && creditStatus === 'pending');

            return (
              <button
                key={tab.id}
                onClick={() => handleTabSelect(tab.id)}
                className={`relative flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors duration-100 cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'bg-[#36ECDE] text-[#00203F] border-[#36ECDE] shadow-[0_0_15px_rgba(54,236,222,0.4)]'
                      : 'bg-[#0F766E] text-white border-[#0F766E] shadow-md'
                    : isDark
                    ? 'bg-[#1A1D21] text-[#E6E9EC] border-white/10 hover:bg-white/10 hover:text-white'
                    : 'bg-white text-[#2F2F2F] border-[#E6E9EC] hover:bg-[#E6E9EC]/50 hover:border-[#0F766E]/30'
                }`}
              >
                {hasPendingBadge && (
                  <span className="absolute -top-1.5 -end-1.5 w-3 h-3 rounded-full bg-amber-400 border-2 border-[#001529]" />
                )}
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? isDark
                        ? 'text-[#00203F]'
                        : 'text-white'
                      : accentTextCls
                  }`}
                />
                <div className="text-start truncate">
                  <div className="truncate">{tab.title}</div>
                  <div
                    className={`text-[10px] font-normal truncate ${
                      isActive
                        ? isDark
                          ? 'text-[#00203F]/80'
                          : 'text-white/85'
                        : mutedCls
                    }`}
                  >
                    {tab.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* LIVE SYSTEM SCREEN CONTAINER */}
        <div
          ref={screenContainerRef}
          className={`rounded-2xl border p-4 sm:p-7 ${
            isDark ? 'bg-[#00203F]/45 border-white/10 shadow-2xl' : 'bg-[#E6E9EC]/40 border-[#E6E9EC] shadow-sm'
          }`}
        >
          {/* PRESENTER + BROWSER HISTORY NAVIGATION BAR */}
          <div className={`flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b ${dividerCls}`}>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => (onGoBack ? onGoBack() : window.history.back())}
                disabled={!canGoBack}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors duration-100 ${
                  canGoBack
                    ? isDark
                      ? 'bg-white/10 hover:bg-white/20 text-[#36ECDE] border-[#36ECDE]/40 cursor-pointer'
                      : 'bg-white hover:bg-slate-50 text-[#00203F] border-[#00203F]/30 cursor-pointer shadow-xs'
                    : isDark
                    ? 'bg-white/5 text-white/30 border-white/10 cursor-not-allowed'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <BackIcon className="w-3.5 h-3.5" />
                <span>{isAr ? '↩ رجوع' : '↩ Back'}</span>
              </button>

              <span className="font-mono-numbers text-xs font-extrabold px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] border border-[#36ECDE]/30">
                {currentTabInfo.num} / 08
              </span>
              <span className={`hidden sm:inline text-xs font-bold ${headingCls}`}>
                {currentTabInfo.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onResetDemo && (
                <button
                  onClick={onResetDemo}
                  title={isAr ? 'إعادة ضبط كافة الشاشات الثماني لحالتها الابتدائية' : 'Reset all 8 screens to clean initial state'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors duration-100 cursor-pointer ${
                    demoResetFlash
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : isDark
                      ? 'bg-[#001529] hover:bg-white/10 text-[#36ECDE] border-[#36ECDE]/30'
                      : 'bg-white hover:bg-slate-50 text-[#00203F] border-[#00203F]/25 shadow-xs'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {demoResetFlash
                      ? isAr
                        ? 'تم الضبط ✓'
                        : 'Reset ✓'
                      : isAr
                      ? 'إعادة ضبط العرض'
                      : 'Reset'}
                  </span>
                </button>
              )}

              <button
                onClick={() => hasPrevTab && triggerCrossJump(roleTabs[activeTabIndex - 1].id)}
                disabled={!hasPrevTab}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors duration-100 ${
                  hasPrevTab
                    ? isDark
                      ? 'bg-[#001529] hover:bg-white/10 text-white border-white/20 cursor-pointer'
                      : 'bg-white hover:bg-slate-50 text-[#00203F] border-slate-300 cursor-pointer'
                    : isDark
                    ? 'bg-white/5 text-white/30 border-white/10 cursor-not-allowed'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <PrevArrowIcon className="w-3.5 h-3.5" />
                <span>{isAr ? 'الإدارة السابقة' : 'Previous'}</span>
              </button>

              <button
                onClick={() => hasNextTab && triggerCrossJump(roleTabs[activeTabIndex + 1].id)}
                disabled={!hasNextTab}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors duration-100 ${
                  hasNextTab
                    ? isDark
                      ? 'bg-[#36ECDE] hover:bg-[#25d8cb] text-[#00203F] border-[#36ECDE] cursor-pointer'
                      : 'bg-[#0F766E] hover:bg-[#115E59] text-white border-[#0F766E] cursor-pointer'
                    : isDark
                    ? 'bg-white/5 text-white/30 border-white/10 cursor-not-allowed'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <span>{isAr ? 'الإدارة التالية' : 'Next'}</span>
                <NextArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* PINNED TOP INCOMING NOTIFICATION / PENDING APPROVAL BANNER */}
          {renderPinnedTopBanner()}

          {/* ========================================================= */}
          {/* SCREEN 01: HR, ATTENDANCE & INCENTIVES (STRICT SEGREGATION) */}
          {/* ========================================================= */}
          {activeTab === 'hr' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '01. الموارد البشرية والحضور والامتثال (HR & WPS)' : '01. HR, Attendance, Visas & Incentives'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'حضور الـ 11 موظفاً، شارة حافز مقروءة فقط من الإنتاج، ورفع كشف WPS للاعتماد في شاشة 08'
                        : '11-staff attendance, read-only yield status badge from Production, and WPS approval routed to Screen 08'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <CalendarCheck className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'قفل حماية الأجور WPS' : 'Oman WPS Payroll Lock'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 3-Part Attendance Form */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-3 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'تسجيل الحضور والإجازات اليومي (11 موظفاً)' : 'Daily Attendance & Leave Entry (11 Staff)'}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                      <select
                        value={selectedStaffRole}
                        onChange={(e) => setSelectedStaffRole(e.target.value)}
                        className={`sm:col-span-2 px-2.5 py-2 rounded-lg text-xs font-semibold ${inputCls}`}
                      >
                        {staffOptions.map((s) => (
                          <option key={s.id} value={s.id}>
                            {isAr ? s.ar : s.en}
                          </option>
                        ))}
                      </select>

                      <select
                        value={attendanceStatus}
                        onChange={(e) => setAttendanceStatus(e.target.value as 'present' | 'leave' | 'absent')}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold ${inputCls}`}
                      >
                        <option value="present">{isAr ? 'حاضر' : 'Present'}</option>
                        <option value="leave">{isAr ? 'إجازة' : 'Leave'}</option>
                        <option value="absent">{isAr ? 'غياب' : 'Absent'}</option>
                      </select>
                    </div>

                    <button
                      onClick={handleLogAttendance}
                      className="w-full mb-3 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-extrabold bg-[#36ECDE] hover:bg-[#25d8cb] text-[#00203F] transition-colors duration-100 cursor-pointer shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isAr ? 'تسجيل الحركة في السجل' : 'Log Attendance'}</span>
                    </button>

                    {attendanceFlashMsg && (
                      <div className="mb-3 p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-bold">
                        {attendanceFlashMsg}
                      </div>
                    )}

                    <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                      {attendanceRecords.slice(0, 5).map((rec) => {
                        const isHighlighted = highlightedAttId === rec.id;
                        return (
                          <div
                            key={rec.id}
                            className={`p-2.5 rounded-lg flex items-center justify-between text-xs border ${
                              isHighlighted ? accentSoftBoxCls : subCardCls
                            }`}
                          >
                            <div>
                              <div className={`font-bold ${headingCls}`}>
                                {isAr ? rec.staffRole : rec.staffRoleEn || rec.staffRole}
                              </div>
                              <span className={`text-[10px] font-mono-numbers ${mutedCls}`}>{rec.time}</span>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                rec.status === 'present'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : rec.status === 'leave'
                                  ? 'bg-blue-500/20 text-blue-400'
                                  : 'bg-rose-500/20 text-rose-400'
                              }`}
                            >
                              {rec.status === 'present'
                                ? isAr
                                  ? 'حاضر ✓'
                                  : 'Present ✓'
                                : rec.status === 'leave'
                                ? isAr
                                  ? 'إجازة'
                                  : 'Leave'
                                : isAr
                                ? 'غياب'
                                : 'Absent'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Read-Only Production Yield Badge (NO jump to 04) + Cross-Screen WPS Governance */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-3 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'حافز الهالك (للقراءة فقط) + رفع كشف WPS' : 'Read-Only Scrap Status & WPS Submission'}
                    </h4>

                    {/* Visa & Health Card Alerts */}
                    <div className="space-y-2 text-xs mb-4">
                      <div className={`p-2.5 rounded-lg flex items-center justify-between ${subCardCls}`}>
                        <div>
                          <div className={`font-bold ${headingCls}`}>
                            {isAr ? 'بطاقات الصحة (بلدية مسقط) — عاملان' : 'Municipality Health Cards (2 Staff)'}
                          </div>
                          <div className={`text-[10px] font-semibold ${amberTextCls}`}>
                            {isAr ? 'متبقي 18 يوماً على الانتهاء' : 'Expires in 18 days'}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          {isAr ? 'تنبيه مبكر' : 'Alert'}
                        </span>
                      </div>
                    </div>

                    {/* STRICT SEGREGATION: Read-Only Status Badge fed from Production (NO button jumping to 04) */}
                    <div
                      className={`p-3.5 rounded-lg mb-4 border ${
                        isScrapExceeded
                          ? 'bg-rose-600/15 border-rose-500/60'
                          : 'bg-emerald-500/10 border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold flex items-center gap-1.5">
                          <Lock className={`w-3.5 h-3.5 ${accentTextCls}`} />
                          <span>{isAr ? 'مؤشر حافز الإنتاج (للقراءة فقط):' : 'Production Yield Bonus (Read-Only):'}</span>
                        </span>
                        <span
                          className={`font-mono-numbers font-extrabold px-2 py-0.5 rounded ${
                            isScrapExceeded ? 'bg-rose-600 text-white' : 'bg-[#00203F] text-[#36ECDE]'
                          }`}
                        >
                          +{calculatedWeeklyBonus} OMR
                        </span>
                      </div>

                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-extrabold ${
                          isScrapExceeded
                            ? 'bg-rose-600 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        <span>
                          {isScrapExceeded
                            ? isAr
                              ? 'الهالك مرتفع 🔴 — إيقاف الحافز تلقائياً'
                              : 'High Scrap 🔴 — Bonus Suspended Automatically'
                            : isAr
                            ? 'الهالك منضبط ✅ — يُصرف الحافز'
                            : 'Scrap Within Limit ✅ — Bonus Eligible'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CROSS-SCREEN WPS APPROVAL FLOW (01 <-> 08) */}
                  {payrollStatus === 'draft' && (
                    <button
                      onClick={() => {
                        setPayrollStatus('pending');
                        setPayrollDecisionNote('');
                      }}
                      className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-extrabold text-xs sm:text-sm transition-colors duration-100 cursor-pointer shadow-sm ${primaryBtnCls}`}
                    >
                      <Lock className="w-4 h-4" />
                      <span>{isAr ? 'رفع كشف الرواتب للاعتماد' : 'Submit WPS Payroll for Approval'}</span>
                    </button>
                  )}

                  {payrollStatus === 'pending' && (
                    <div className={`p-3.5 rounded-lg border text-xs space-y-2 ${amberSoftBoxCls}`}>
                      <div className={`font-bold ${isDark ? 'text-amber-300' : 'text-[#92400E]'}`}>
                        {isAr
                          ? '⏳ معلّق بانتظار اعتماد الملاك (ملف البنك مقفول)'
                          : '⏳ Pending Owners Approval — Bank File Locked'}
                      </div>
                      <button
                        onClick={() => triggerCrossJump('owners')}
                        className="w-full py-2 px-3 rounded-md bg-[#00203F] hover:bg-[#002d58] text-[#36ECDE] font-bold border border-[#36ECDE]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{isAr ? 'الانتقال لشاشة 08 (الملاك) للاعتماد' : 'Go to Screen 08 (Owners) to Approve'}</span>
                        <JumpArrow className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {payrollStatus === 'approved' && (
                    <div className="p-3.5 rounded-lg bg-emerald-600 text-white text-xs space-y-1.5 font-bold">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{isAr ? '✅ معتمد للتحويل البنكي (WPS)' : '✅ Approved for Bank Transfer (WPS)'}</span>
                        </div>
                        <button
                          onClick={() => setPayrollStatus('draft')}
                          className="text-[11px] bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded cursor-pointer"
                        >
                          {isAr ? 'إعادة' : 'Reset'}
                        </button>
                      </div>
                      {payrollDecisionNote && (
                        <div className="text-[11px] opacity-95">
                          {isAr ? `ملاحظة الإدارة: «${payrollDecisionNote}»` : `Owner Note: "${payrollDecisionNote}"`}
                        </div>
                      )}
                    </div>
                  )}

                  {payrollStatus === 'rejected' && (
                    <div className="p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-200 text-xs space-y-1.5 font-bold">
                      <div className="flex items-center justify-between gap-2">
                        <span>{isAr ? '✕ تم رفض الكشف من الإدارة — يرجى التعديل وإعادة الرفع' : '✕ Returned by Management — Revise & Resubmit'}</span>
                        <button
                          onClick={() => setPayrollStatus('draft')}
                          className="text-[11px] bg-[#00203F] text-white px-2.5 py-1 rounded cursor-pointer"
                        >
                          {isAr ? 'تعديل' : 'Edit'}
                        </button>
                      </div>
                      {payrollDecisionNote && (
                        <div className="text-[11px] text-rose-300">
                          {isAr ? `سبب الرفض من الملاك: «${payrollDecisionNote}»` : `Rejection Reason: "${payrollDecisionNote}"`}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: ملفات وعقود الموظفين، إدارة الإجازات السنوية والمرضية، سجل الجزاءات والإنذارات، تجديد الإقامات وبطاقات العمل والبطاقات الصحية، تقييم الأداء الدوري، ومستحقات نهاية الخدمة.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: employee files & contracts, annual/sick leave management, disciplinary & warning records, Oman visa/labor/health-card renewals, periodic performance reviews, and end-of-service gratuity.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 02: INVENTORY & COLD CHAIN                         */}
          {/* ========================================================= */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Warehouse className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '02. المخزون وسلسلة التبريد (FEFO & Cold Chain)' : '02. Inventory (FEFO) & Cold Chain'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'صرف الخامات يثبّت الكمية (للقراءة فقط) في قسم 04 ويوثّق GRN في قسم 07، والحرارة تحدّث رادار 08'
                        : 'Stock issue locks read-only qty in Dept 04 & confirms GRN in Dept 07; fridge temp updates Dept 08 Radar'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'محجوب عنه تعديل الأسعار أو الشراء' : 'Prices & PO Issuance Hidden'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-3 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'صرف خامات لأمر التشغيل #104 بقفل FEFO وتوثيق GRN' : 'Issue Stock to JO #104 (FEFO) & Confirm GRN'}
                    </h4>
                    <div className="space-y-3 mb-4 text-xs">
                      <div>
                        <label className={`block font-semibold mb-1 ${headingCls}`}>
                          {isAr ? '١. اختر التشغيلة (اختر الدفعة الأحدث لتجربة قفل FEFO):' : '1. Select Batch (pick newer batch to test FEFO lock):'}
                        </label>
                        <select
                          value={selectedBatchToIssue}
                          onChange={(e) => setSelectedBatchToIssue(e.target.value as 'lot092' | 'lot104')}
                          className={`w-full px-3 py-2 rounded-lg text-xs font-semibold ${inputCls}`}
                        >
                          <option value="lot092">
                            {isAr
                              ? `LOT #MOZ-092 — تنتهي 15 يناير (المتبقي: ${lot092Stock} كجم — الأولى بالصرف)`
                              : `LOT #MOZ-092 — Exp 15 Jan (${lot092Stock} kg left — FEFO Priority 1)`}
                          </option>
                          <option value="lot104">
                            {isAr
                              ? `LOT #MOZ-104 — تنتهي 28 فبراير (المتبقي: ${lot104Stock} كجم — أحدث)`
                              : `LOT #MOZ-104 — Exp 28 Feb (${lot104Stock} kg left — Newer)`}
                          </option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={`block font-semibold mb-1 ${headingCls}`}>
                            {isAr ? '٢. الكمية المنصرفة (كجم):' : '2. Issue Qty (kg):'}
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={issueBatchQtyStr}
                            onChange={(e) => setIssueBatchQtyStr(e.target.value)}
                            className={`w-full px-3 py-2 rounded-lg text-xs font-mono-numbers ${inputCls}`}
                          />
                        </div>
                        <div>
                          <label className={`block font-semibold mb-1 ${headingCls}`}>
                            {isAr ? '٣. خط الإنتاج المستلم:' : '3. Target Line:'}
                          </label>
                          <select
                            value={issueTargetLine}
                            onChange={(e) => setIssueTargetLine(e.target.value)}
                            className={`w-full px-2.5 py-2 rounded-lg text-xs ${inputCls}`}
                          >
                            {PRODUCTION_LINES_DATA.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.name[lang]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {isFefoLocked && (
                      <div className="mb-4 p-3 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-300 text-xs font-bold flex items-start gap-2">
                        <Lock className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? '🔒 قفل FEFO: يمنع صرف الدفعة الأحدث #MOZ-104 قبل استنفاد الدفعة الأقرب صلاحية #MOZ-092!'
                            : '🔒 FEFO Lock: Cannot issue newer #MOZ-104 while older #MOZ-092 still has stock!'}
                        </span>
                      </div>
                    )}

                    {(batchIssuedMsg || grnVerified) && (
                      <div className="mb-4 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs space-y-2">
                        <div className="font-bold">
                          {batchIssuedMsg ||
                            (isAr
                              ? `✓ المنصرف الحالي لأمر #104: ${issuedRawQty.toLocaleString()} كجم — ومستند GRN موثّق في قسم 07`
                              : `✓ Current JO #104 baseline: ${issuedRawQty.toLocaleString()} kg & GRN marked in Dept 07`)}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => triggerCrossJump('production')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'معاينة الكمية في قسم 04' : 'View Locked Qty in Dept 04'}</span>
                            <JumpArrow className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => triggerCrossJump('accounting')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'تحقق من GRN في قسم 07' : 'View GRN in Dept 07'}</span>
                            <JumpArrow className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    disabled={isFefoLocked}
                    onClick={handleIssueBatch}
                    className={`w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors duration-100 ${
                      isFefoLocked
                        ? 'bg-slate-600/40 text-slate-400 cursor-not-allowed'
                        : `${primaryBtnCls} cursor-pointer`
                    }`}
                  >
                    {isFefoLocked ? (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>{isAr ? '🔒 مقفل بقواعد FEFO' : '🔒 Locked by FEFO Rule'}</span>
                      </>
                    ) : (
                      <span>{isAr ? 'صرف الخامات لأمر #104 وتأكيد GRN' : 'Issue Stock to JO #104 & Verify GRN'}</span>
                    )}
                  </button>
                </div>

                {/* Live Mozzarella Cold Chain */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Thermometer className={`w-5 h-5 ${accentTextCls}`} />
                        <h4 className={`text-sm sm:text-base font-bold font-arabic-heading ${headingCls}`}>
                          {isAr ? 'حرارة غرفة تبريد الموتزاريلا (صافي جولد)' : 'Mozzarella Cold-Room Monitor'}
                        </h4>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-mono-numbers font-bold ${
                          isColdChainSafe ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {coldTemp.toFixed(1)}°C
                      </span>
                    </div>

                    <div className="mb-4">
                      <label className={`block text-xs font-semibold mb-1 ${headingCls}`}>
                        {isAr ? 'إدخال القراءة الحالية (°م):' : 'Log Current Temp (°C):'}
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={coldTempStr}
                        onChange={(e) => setColdTempStr(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg text-xs font-mono-numbers mb-3 ${inputCls}`}
                      />
                      <input
                        type="range"
                        min="0"
                        max="8"
                        step="0.2"
                        value={Math.min(8, Math.max(0, coldTemp))}
                        onChange={(e) => setColdTempStr(e.target.value)}
                        className="w-full h-2 bg-slate-600/40 rounded-lg appearance-none cursor-pointer accent-[#36ECDE]"
                      />
                      <div className={`flex justify-between text-[10px] mt-1 font-semibold ${mutedCls}`}>
                        <span>0°C</span>
                        <span className="text-[#36ECDE] bg-[#00203F] px-2 rounded">
                          {isAr ? 'النطاق الآمن: 2°م - 4°م' : 'Safe: 2°C - 4°C'}
                        </span>
                        <span>8°C</span>
                      </div>
                    </div>

                    {!isColdChainSafe ? (
                      <div className="p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-300 text-xs space-y-2 font-bold">
                        <div className="flex items-start gap-2">
                          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                          <span>
                            {isAr
                              ? '🚨 إنذار حرج: الحرارة خارج النطاق (2°م–4°م) — تحوّل مؤشر المخزون للأحمر 🔴 في رادار الملاك (قسم 08)!'
                              : '🚨 Critical Alarm: Temp outside 2°C–4°C — Warehouse pill turned RED 🔴 on Owners Radar (Dept 08)!'}
                          </span>
                        </div>
                        <button
                          onClick={() => triggerCrossJump('owners')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold cursor-pointer"
                        >
                          <span>{isAr ? 'شاهد الإنذار على رادار الملاك (08)' : 'View Live Alert on Owners Radar (08)'}</span>
                          <JumpArrow className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs flex items-center gap-2 font-bold">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{isAr ? 'سلسلة التبريد منضبطة تماماً (2°م - 4°م) ✓' : 'Cold chain verified compliant (2°C–4°C) ✓'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: الجرد المفاجئ والدوري (Cycle Count)، تنبيهات حدود إعادة الطلب (Min/Max)، تتبع صلاحية الخامات ومواد التعبئة (FEFO)، سجل مرتجعات المخزن، وإدارة مخزن المنتج التام.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: blind & periodic Cycle Counts, Min/Max reorder alerts, raw material & packaging shelf-life tracking (FEFO), warehouse return logs, and finished-goods store management.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 03: PURCHASING & APPROVED VENDOR GATE              */}
          {/* ========================================================= */}
          {activeTab === 'purchasing' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '03. المشتريات والموردين وبوابة DoA (Purchasing & RFQ)' : '03. Purchasing, Suppliers & DoA Gate'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'مقارنة 3 موردين مسجلين + قفل المورد غير المعتمد + توجيه > 1,000 ر.ع. لبوابة الملاك في شاشة 08'
                        : '3-Vendor Quote Comparison + Unregistered Vendor Lock + DoA Routing > 1,000 OMR to Screen 08'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'حد الصلاحية المباشرة: 1,000 ر.ع.' : 'Direct PO Limit: 1,000 OMR'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Clean Purchase Request Panel */}
                <div className={`p-5 sm:p-6 rounded-xl ${cardCls}`}>
                  <h4 className={`text-sm sm:text-base font-bold mb-4 font-arabic-heading ${headingCls}`}>
                    {isAr ? 'طلب شراء خامات (#PR-2026-108)' : 'Material Purchase Request (#PR-2026-108)'}
                  </h4>

                  <div className="space-y-4 mb-5">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                        {isAr ? '١. الصنف المطلوب شراؤه:' : '1. Material Required:'}
                      </label>
                      <select
                        value={prMaterial}
                        onChange={(e) => {
                          setPrMaterial(e.target.value);
                          setPoStatus('draft');
                          setPaymentApproved(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-xs font-semibold ${inputCls}`}
                      >
                        {Object.entries(prMaterialNames).map(([k, v]) => (
                          <option key={k} value={k}>
                            {isAr ? v.ar : v.en}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                          {isAr ? '٢. الكمية المطلوبة:' : '2. Quantity:'}
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={prQtyStr}
                          onChange={(e) => {
                            setPrQtyStr(e.target.value);
                            setPoStatus('draft');
                            setPaymentApproved(false);
                          }}
                          className={`w-full px-3 py-2 rounded-lg text-xs font-mono-numbers ${inputCls}`}
                        />
                      </div>

                      <div>
                        <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                          {isAr ? '٣. القيمة الإجمالية (ر.ع.):' : '3. Total Amount (OMR):'}
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={prAmountStr}
                          onChange={(e) => {
                            setPrAmountStr(e.target.value);
                            setPoStatus('draft');
                            setPaymentApproved(false);
                          }}
                          className={`w-full px-3 py-2 rounded-lg text-xs font-mono-numbers font-bold ${inputCls}`}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setPrAmountStr('850');
                          setPoStatus('draft');
                          setPaymentApproved(false);
                        }}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${subCardCls}`}
                      >
                        {isAr ? '850 ر.ع. (مباشر ≤ 1,000)' : '850 OMR (Direct ≤ 1,000)'}
                      </button>
                      <button
                        onClick={() => {
                          setPrAmountStr('1450');
                          setPoStatus('draft');
                          setPaymentApproved(false);
                        }}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${subCardCls}`}
                      >
                        {isAr ? '1,450 ر.ع. (بوابة DoA > 1,000)' : '1,450 OMR (DoA > 1,000)'}
                      </button>
                    </div>
                  </div>

                  {/* Unregistered Vendor Lock Gate */}
                  {isUnregisteredVendorBlocked && (
                    <div className="mb-4 p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-xs space-y-2.5">
                      <div className="font-bold text-rose-300">
                        {isAr
                          ? '⛔ ممنوع الشراء من مورد غير معتمد — ارفع طلب اعتماد المورد للإدارة (قسم 08)'
                          : '⛔ Purchasing from Unregistered Vendor Blocked — Submit Vendor Approval Request to Management (Dept 08)'}
                      </div>
                      <input
                        type="text"
                        value={unregisteredVendorName}
                        onChange={(e) => setUnregisteredVendorName(e.target.value)}
                        placeholder={isAr ? 'اسم المورد المطلوب اعتماده...' : 'New supplier name...'}
                        className={`w-full px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                      />
                      {vendorStatus === 'pending' ? (
                        <button
                          onClick={() => triggerCrossJump('owners')}
                          className="w-full py-2 px-3 rounded-md bg-[#00203F] text-[#36ECDE] font-bold border border-[#36ECDE]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>{isAr ? '⏳ معلّق — انتقل لشاشة 08 لاعتماد المورد' : '⏳ Pending — Go to Screen 08 to Approve Vendor'}</span>
                          <JumpArrow className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={handleSubmitVendorApproval}
                          className="w-full py-2 px-3 rounded-md bg-amber-500 hover:bg-amber-400 text-[#00203F] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>{isAr ? 'رفع طلب اعتماد المورد لقسم 08' : 'Submit Vendor Approval to Dept 08'}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {!isUnregisteredVendorBlocked && prExceedsDoaLimit && poStatus === 'draft' && (
                    <div className={`mb-4 p-3 rounded-lg border text-xs flex items-start gap-2 ${amberSoftBoxCls}`}>
                      <Lock className={`w-4 h-4 shrink-0 mt-0.5 ${amberTextCls}`} />
                      <span>
                        {isAr
                          ? 'تفعيل قفل DoA: المبلغ يتجاوز 1,000 ر.ع. — يتجه الطلب لاعتماد الملاك في شاشة 08.'
                          : 'DoA Lock active: Amount > 1,000 OMR — routes to Owners approval in Screen 08.'}
                      </span>
                    </div>
                  )}

                  {poStatus === 'draft' && (
                    <button
                      disabled={isUnregisteredVendorBlocked}
                      onClick={handleSubmitPR}
                      className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors duration-100 shadow-sm ${
                        isUnregisteredVendorBlocked
                          ? 'bg-slate-600/40 text-slate-400 cursor-not-allowed'
                          : prExceedsDoaLimit
                          ? 'bg-amber-500 hover:bg-amber-400 text-[#00203F] cursor-pointer'
                          : `${primaryBtnCls} cursor-pointer`
                      }`}
                    >
                      <span>
                        {isUnregisteredVendorBlocked
                          ? isAr
                            ? '🔒 مقفل — بانتظار اعتماد المورد أولاً'
                            : '🔒 Locked — Vendor Approval Required'
                          : prExceedsDoaLimit
                          ? isAr
                            ? '🔒 إرسال لاعتماد الملاك (بوابة DoA)'
                            : '🔒 Route to Owners Approval (DoA Gate)'
                          : isAr
                          ? '✓ إصدار أمر الشراء المباشر (ضمن الصلاحية)'
                          : '✓ Issue Direct Purchase Order (Within Limit)'}
                      </span>
                    </button>
                  )}

                  {poStatus === 'pending' && (
                    <div className={`p-3.5 rounded-lg border text-xs space-y-2.5 ${amberSoftBoxCls}`}>
                      <div className={`font-bold ${isDark ? 'text-amber-300' : 'text-[#92400E]'}`}>
                        {isAr
                          ? '⏳ معلّق — بوابة DoA بانتظار الملاك (أُضيف لصندوق الاعتمادات في شاشة 08)'
                          : '⏳ Pending — At DoA Gate awaiting Owners (Added to Screen 08 Queue)'}
                      </div>
                      <button
                        onClick={() => triggerCrossJump('owners')}
                        className="w-full py-2 px-3 rounded-md bg-[#00203F] hover:bg-[#002d58] text-[#36ECDE] font-bold border border-[#36ECDE]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{isAr ? 'الانتقال لشاشة 08 (الملاك) للاعتماد' : 'Go to Screen 08 (Owners) to Approve'}</span>
                        <JumpArrow className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {poStatus === 'approved' && (
                    <div className="p-3.5 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-xs space-y-2">
                      <div className="font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>
                          {isAr
                            ? '✅ تم إصدار أمر الشراء (PO) وتفعيل بند PO في المطابقة الثلاثية بقسم 07'
                            : '✅ Purchase Order (PO) Issued & Checked in Dept 07 3-Way Match'}
                        </span>
                      </div>
                      {poDecisionNote && (
                        <div className="text-[11px] opacity-95">
                          {isAr ? `ملاحظة الملاك: «${poDecisionNote}»` : `Owner Note: "${poDecisionNote}"`}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => triggerCrossJump('accounting')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#00203F] text-[#36ECDE] font-bold cursor-pointer"
                        >
                          <span>{isAr ? 'عرض المطابقة في قسم 07 (المالية)' : 'View 3-Way Match in Dept 07'}</span>
                          <JumpArrow className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => {
                            setPoStatus('draft');
                            setPaymentApproved(false);
                          }}
                          className="px-2.5 py-1.5 rounded bg-white/10 text-white font-bold cursor-pointer"
                        >
                          {isAr ? 'طلب جديد' : 'New PR'}
                        </button>
                      </div>
                    </div>
                  )}

                  {poStatus === 'rejected' && (
                    <div className="p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-200 text-xs space-y-1.5 font-bold">
                      <div className="flex items-center justify-between gap-2">
                        <span>{isAr ? '✕ تم رفض طلب الشراء من الملاك' : '✕ PO Rejected by Owners'}</span>
                        <button
                          onClick={() => setPoStatus('draft')}
                          className="px-2.5 py-1 rounded bg-[#00203F] text-white cursor-pointer"
                        >
                          {isAr ? 'تعديل' : 'Edit'}
                        </button>
                      </div>
                      {poDecisionNote && (
                        <div className="text-[11px] text-rose-300">
                          {isAr ? `سبب الرفض: «${poDecisionNote}»` : `Reason: "${poDecisionNote}"`}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 3 Clear Registered Vendors + Unregistered Vendor Selector */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-2 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'مقارنة 3 عروض أسعار وبوابة المورد المعتمد' : '3-Vendor Quote Comparison & Approved Vendor Gate'}
                    </h4>
                    <p className={`text-xs mb-4 ${mutedCls}`}>
                      {isAr
                        ? 'اختر من الموردين الثلاثة المسجلين، أو اختبر اختيار مورد غير مسجل:'
                        : 'Select from 3 approved registered vendors, or test selecting an unregistered vendor:'}
                    </p>
                    <div className="space-y-2.5">
                      {supplierQuotes.map((q) => {
                        const isSel = selectedQuote === q.id;
                        const estTotal = Math.round(prQty * q.unitPrice);
                        return (
                          <div
                            key={q.id}
                            onClick={() => handleSelectQuote(q.id, q.unitPrice)}
                            className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-3 ${
                              isSel ? accentSoftBoxCls : subCardCls
                            }`}
                          >
                            <div>
                              <div className={`font-bold text-xs ${headingCls}`}>{isAr ? q.vendorAr : q.vendorEn}</div>
                              <div className={`text-[10px] ${mutedCls}`}>{q.leadTime}</div>
                            </div>
                            <div className="text-end shrink-0">
                              <div className="font-mono-numbers font-extrabold text-xs text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded">
                                {estTotal.toLocaleString()} OMR
                              </div>
                              <div className="text-[10px] font-semibold mt-0.5">{q.badge}</div>
                            </div>
                          </div>
                        );
                      })}

                      {/* Unregistered Vendor Option */}
                      <div
                        onClick={handleSelectUnregisteredVendor}
                        className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between gap-3 ${
                          selectedQuote === 'unreg'
                            ? vendorStatus === 'approved'
                              ? 'bg-emerald-500/15 border-emerald-500'
                              : 'bg-rose-600/20 border-rose-500'
                            : subCardCls
                        }`}
                      >
                        <div>
                          <div className={`font-bold text-xs ${vendorStatus === 'approved' ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {vendorStatus === 'approved'
                              ? isAr
                                ? `✅ ${unregisteredVendorName} (مورد معتمد حديثاً من الإدارة)`
                                : `✅ ${unregisteredVendorName} (Newly Approved by Owners)`
                              : isAr
                              ? '❌ مورد غير مسجل (اختبار قفل الموردين)'
                              : '❌ Unregistered Vendor (Test Vendor Gate)'}
                          </div>
                          <div className={`text-[10px] ${mutedCls}`}>
                            {isAr ? 'مقفل برمجياً حتى اعتماد الإدارة في شاشة 08' : 'Blocked until approved by Owners in Screen 08'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Explicit Owners Authority Note */}
                  <div className="mt-4 p-3 rounded-lg bg-[#00203F] border border-[#36ECDE]/40 text-xs text-[#36ECDE] font-bold">
                    {isAr
                      ? 'صلاحية الملاك: للملاك والمدير العام صلاحية الاعتماد والشراء المباشر الفوري من شاشة 08'
                      : 'Owners Authority: Owners & GM have full authority to approve and execute immediate direct purchases from Screen 08'}
                  </div>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: تقييم التزام الموردين وجودة التوريد، إدارة العقود السنوية والاتفاقيات الإطارية، أوامر الشراء المتكررة، متابعة الشحنات والاستيراد، ومرتجعات الموردين.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: supplier SLA & quality scorecards, annual contracts & blanket agreements, recurring purchase orders, import shipment tracking, and supplier return notes.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 04: PRODUCTION & YIELD (LOCKED WAREHOUSE BASELINE) */}
          {/* ========================================================= */}
          {activeTab === 'production' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '04. الإنتاج وضبط الهالك (5 خطوط إنتاج)' : '04. Production & Yield Control (5 Lines)'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'المنصرف من المخزن (02) مقفل للقراءة فقط منعاً للتعديل، وتجاوز 1.5% يظهر في شاشة الملاك 08 ويوقف الحافز في 01'
                        : 'Warehouse baseline (02) is locked read-only; > 1.5% scrap triggers Screen 08 alert & stops Dept 01 bonus'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <EyeOff className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'محجوب عنه أسعار الشراء وهوامش الربح' : 'Prices & Margins Hidden'}</span>
                </div>
              </div>

              <div className={`max-w-3xl mx-auto p-5 sm:p-7 rounded-xl ${cardCls}`}>
                <div className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b ${dividerCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? 'أمر التشغيل اليومي (#104) وحساب الهالك التلقائي' : 'Daily Job Order (#104) & Live Scrap Calculation'}
                    </h4>
                    <span className={`text-[11px] ${mutedCls}`}>
                      {isAr
                        ? 'فصل صلاحيات تام: مشرف الإنتاج يدخل الكمية المنتجة فقط'
                        : 'Strict segregation: Production supervisor enters finished output only'}
                    </span>
                  </div>
                  <span className="font-mono-numbers text-xs px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] font-bold">
                    {batchCode}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                        {isAr ? '١. خط الإنتاج (5 خطوط إنتاج):' : '1. Production Line (5 Lines):'}
                      </label>
                      <select
                        value={selectedProductionLine}
                        onChange={(e) => setSelectedProductionLine(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-lg text-xs font-semibold ${inputCls}`}
                      >
                        {PRODUCTION_LINES_DATA.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                        {isAr ? '٢. رقم التشغيلة (Job / Batch #):' : '2. Job / Batch Code:'}
                      </label>
                      <input
                        type="text"
                        value={batchCode}
                        onChange={(e) => setBatchCode(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-lg font-mono-numbers text-xs ${inputCls}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* STRICT LOCKED READ-ONLY FIELD FROM WAREHOUSE (NO BUTTON TO EDIT 02) */}
                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                        {isAr ? '٣. المنصرف من المخزن (كجم):' : '3. Warehouse Issued Qty (kg):'}
                      </label>
                      <div
                        className={`w-full px-3 py-2.5 rounded-lg font-mono-numbers text-xs font-extrabold flex items-center justify-between border opacity-90 cursor-not-allowed ${
                          isDark
                            ? 'bg-[#001529]/80 border-white/15 text-[#36ECDE]'
                            : 'bg-slate-100 border-slate-300 text-[#00203F]'
                        }`}
                      >
                        <span>{issuedRawQty.toLocaleString()} kg</span>
                        <span className={`font-sans text-[10px] font-bold ${amberTextCls}`}>
                          {isAr ? '🔒 مسجل من المخزن — غير قابل للتعديل' : '🔒 Warehouse Locked — Read-Only'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold mb-1.5 ${headingCls}`}>
                        {isAr ? '٤. الإنتاج التام الفعلي (كجم):' : '4. Actual Finished Output (kg):'}
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={outputQtyStr}
                        onChange={(e) => setOutputQtyStr(e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-lg font-mono-numbers text-xs font-bold ${inputCls}`}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setOutputQtyStr(String(Math.round(issuedRawQty * 0.99)))}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${subCardCls}`}
                      >
                        {isAr ? 'إنتاج منضبط (1.0% هالك)' : 'Target Output (1.0% Scrap)'}
                      </button>
                      <button
                        onClick={() => setOutputQtyStr(String(Math.round(issuedRawQty * 0.97)))}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${subCardCls}`}
                      >
                        {isAr ? 'هالك مرتفع 3.0% (تجاوز!)' : 'High Scrap 3.0% (Alert!)'}
                      </button>
                    </div>

                    <div
                      className={`font-mono-numbers text-sm font-extrabold px-3 py-1 rounded-lg ${
                        isScrapExceeded ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {isAr ? 'نسبة الهالك:' : 'Scrap:'} {computedScrapPct.toFixed(1)}%
                    </div>
                  </div>

                  {isScrapExceeded ? (
                    <div className="p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-xs space-y-2.5">
                      <div className="flex items-start gap-2 text-rose-300 font-bold">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? '🚨 قفل الهالك (> 1.5%): تحوّل رادار الملاك (08) للأحمر 🔴 وتم إيقاف حافز الهالك الأسبوعي في الموارد البشرية (01)!'
                            : '🚨 Yield Lock (> 1.5%): Owners Radar (08) turned RED 🔴 & HR Bonus (01) suspended!'}
                        </span>
                      </div>
                      <input
                        type="text"
                        value={scrapNote}
                        onChange={(e) => setScrapNote(e.target.value)}
                        placeholder={isAr ? 'أدخل السبب الفني للتجاوز (إلزامي)...' : 'Enter mandatory technical reason to unlock...'}
                        className={`w-full px-3 py-2 rounded-lg text-xs ${inputCls}`}
                      />
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs flex items-center gap-2 font-bold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? 'نسبة الهالك ضمن الحدود الآمنة (< 1.5%) — حافز الجودة فعّال في قسم 01 ✓'
                          : 'Scrap within limit (< 1.5%) — Weekly incentive active in Dept 01 ✓'}
                      </span>
                    </div>
                  )}

                  <button
                    disabled={isScrapSubmitBlocked}
                    onClick={handleSaveJobOrder}
                    className={`w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors duration-100 ${
                      isScrapSubmitBlocked
                        ? 'bg-slate-600/40 text-slate-400 cursor-not-allowed border border-slate-600/40'
                        : `${primaryBtnCls} cursor-pointer shadow-sm`
                    }`}
                  >
                    {isScrapSubmitBlocked ? (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>{isAr ? '🔒 مقفل — أدخل السبب الفني لتجاوز الهالك' : '🔒 Locked — Enter Technical Scrap Reason'}</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>
                          {jobOrderSaved
                            ? isAr
                              ? '✓ تم إغلاق أمر التشغيل وتحديث المخزن التام'
                              : '✓ Job Order Closed & Synced'
                            : isAr
                            ? 'حفظ وإرسال أمر التشغيل لمستودع التام'
                            : 'Save & Transmit Job Order'}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: جدولة الإنتاج الأسبوعية للخطوط الخمسة، إدارة شجرة المواد المقفولة (BOM)، سجل أعطال وتوقف الماكينات (Downtime)، الصيانة الوقائية، والمطابقة المزدوجة مع مخزن المنتج التام.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: weekly 5-line production scheduling, locked Bill of Materials (BOM) governance, machine downtime logs, preventive maintenance alerts, and finished-goods store double-check.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 05: B2B CRM & SALES                                */}
          {/* ========================================================= */}
          {activeTab === 'sales' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '05. المبيعات وعلاقات العملاء (B2B CRM & Credit Lock)' : '05. B2B CRM, Sales Orders & Credit Lock'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'قفل الائتمان يمنع الشحن في قسم 06 حتى يُرفع طلب الاستثناء للملاك ويُعتمد في قسم 08'
                        : 'Credit lock blocks dispatch in Dept 06 until exception is approved by Owners in Dept 08'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'قفل آلي > 45 يوم أو تجاوز السقف' : 'Auto-Block > 45d or Limit'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 sm:p-6 rounded-xl ${cardCls}`}>
                  <h4 className={`text-sm sm:text-base font-bold mb-4 font-arabic-heading ${headingCls}`}>
                    {isAr ? 'نموذج أمر البيع وفحص الائتمان الحي' : 'Live Sales Order & Credit Gate'}
                  </h4>

                  <div className="space-y-3 mb-4 text-xs">
                    <div>
                      <label className={`block font-semibold mb-1 ${headingCls}`}>
                        {isAr ? '١. العميل:' : '1. Select Account:'}
                      </label>
                      <select
                        value={selectedClient}
                        onChange={(e) => handleSelectClient(e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg text-xs font-semibold ${inputCls}`}
                      >
                        {Object.entries(clientAccounts).map(([key, c]) => (
                          <option key={key} value={key}>
                            {isAr ? c.nameAr : c.nameEn}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={`block font-semibold mb-1 ${headingCls}`}>
                          {isAr ? '٢. خط الإنتاج:' : '2. Product Line:'}
                        </label>
                        <select
                          value={salesProductLine}
                          onChange={(e) => setSalesProductLine(e.target.value)}
                          className={`w-full px-2.5 py-2 rounded-lg text-xs ${inputCls}`}
                        >
                          {PRODUCTION_LINES_DATA.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.name[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={`block font-semibold mb-1 ${headingCls}`}>
                          {isAr ? '٣. قيمة الطلبية (ر.ع.):' : '3. Order Value (OMR):'}
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={salesOrderAmountStr}
                          onChange={(e) => handleOrderAmountChange(e.target.value)}
                          className={`w-full px-2.5 py-2 rounded-lg text-xs font-mono-numbers ${inputCls}`}
                        />
                      </div>
                    </div>

                    <div className={`p-3 rounded-lg space-y-1.5 font-mono-numbers ${subCardCls}`}>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'السقف الائتماني:' : 'Credit Limit:'}</span>
                        <span className="font-bold">{currentClient.limit.toLocaleString()} OMR</span>
                      </div>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'الرصيد القائم:' : 'Current Balance:'}</span>
                        <span className={`font-bold ${amberTextCls}`}>{currentClient.balance.toLocaleString()} OMR</span>
                      </div>
                      <div className={`flex justify-between border-t pt-1.5 font-sans ${dividerCls}`}>
                        <span className={mutedCls}>{isAr ? 'الإجمالي بعد الطلبية:' : 'Projected Exposure:'}</span>
                        <span
                          className={`font-extrabold ${
                            isClientNaturallyOverLimit && !isCreditCleared ? 'text-rose-500' : 'text-emerald-500'
                          }`}
                        >
                          {projectedExposure.toLocaleString()} OMR
                        </span>
                      </div>
                    </div>
                  </div>

                  {creditStatus === 'locked' && (
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-300 text-xs font-bold flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          {isAr
                            ? '⛔ موقوف — تجاوز الحد الائتماني (أو فواتير متأخرة > 45 يوماً). الشحن محظور أيضاً في قسم 06!'
                            : '⛔ Blocked — Exceeded Credit Limit / Overdue (> 45d). Dispatch also locked in Dept 06!'}
                        </span>
                      </div>
                      <button
                        onClick={handleRequestCreditWaiver}
                        className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-extrabold text-xs bg-amber-500 hover:bg-amber-400 text-[#00203F] transition-colors duration-100 cursor-pointer"
                      >
                        <Lock className="w-4 h-4" />
                        <span>{isAr ? 'رفع طلب استثناء للإدارة' : 'Submit Credit Exception Request'}</span>
                      </button>
                    </div>
                  )}

                  {creditStatus === 'pending' && (
                    <div className={`p-3.5 rounded-lg border text-xs space-y-2.5 ${amberSoftBoxCls}`}>
                      <div className={`font-bold ${isDark ? 'text-amber-300' : 'text-[#92400E]'}`}>
                        {isAr
                          ? '⏳ طلب الاستثناء الائتماني معلّق في قائمة اعتمادات الملاك (قسم 08)'
                          : '⏳ Credit Exception Pending in Owners Approval Queue (Dept 08)'}
                      </div>
                      <button
                        onClick={() => triggerCrossJump('owners')}
                        className="w-full py-2 px-3 rounded-md bg-[#00203F] hover:bg-[#002d58] text-[#36ECDE] font-bold border border-[#36ECDE]/40 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{isAr ? 'الانتقال لشاشة 08 (الملاك) للاعتماد' : 'Go to Screen 08 (Owners) to Approve'}</span>
                        <JumpArrow className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {isCreditCleared && (
                    <div className="p-3.5 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-xs space-y-2">
                      <div className="font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>
                          {isAr
                            ? '✅ الائتمان معتمد — أمر البيع سالك وجاهز للإفراج الفني في قسم 06'
                            : '✅ Credit Approved — Order Cleared & Unlocked in Dept 06 (QC)'}
                        </span>
                      </div>
                      {creditDecisionNote && (
                        <div className="text-[11px] opacity-95">
                          {isAr ? `ملاحظة الإدارة: «${creditDecisionNote}»` : `Owner Note: "${creditDecisionNote}"`}
                        </div>
                      )}
                      <button
                        onClick={() => triggerCrossJump('qc')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#00203F] text-[#36ECDE] font-bold cursor-pointer"
                      >
                        <span>{isAr ? 'الانتقال لقسم 06 (الجودة والشحن)' : 'Proceed to Dept 06 (QC & Dispatch)'}</span>
                        <JumpArrow className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {creditStatus === 'rejected' && (
                    <div className="p-3.5 rounded-lg bg-rose-600/20 border border-rose-500 text-rose-200 text-xs space-y-1.5 font-bold">
                      <div className="flex items-center justify-between gap-2">
                        <span>{isAr ? '✕ تم رفض الاستثناء الائتماني من الإدارة' : '✕ Credit Exception Rejected by Management'}</span>
                        <button
                          onClick={() => handleSelectClient('lulu')}
                          className="px-2.5 py-1 rounded bg-[#00203F] text-white cursor-pointer"
                        >
                          {isAr ? 'اختر عميلاً ملتزماً' : 'Pick Valid Client'}
                        </button>
                      </div>
                      {creditDecisionNote && (
                        <div className="text-[11px] text-rose-300">
                          {isAr ? `سبب الرفض: «${creditDecisionNote}»` : `Reason: "${creditDecisionNote}"`}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Sample Box & Marketing Pipeline */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-3 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'متابعة عينات التذوق (Sample Box Pipeline)' : 'Sample Box & B2B Pipeline'}
                    </h4>
                    <p className={`text-xs mb-4 leading-relaxed ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'تتبع إرسال عينات جبنة صافي جولد والشاي والقهوة لمديري المشتريات بالفنادق وسلاسل التجزئة.'
                        : 'Track gourmet sample boxes delivered to Horeca purchasing directors with automated follow-ups.'}
                    </p>
                    <div className="space-y-2.5 text-xs">
                      <div className={`p-3 rounded-lg flex items-center justify-between ${subCardCls}`}>
                        <div>
                          <div className={`font-bold ${headingCls}`}>{isAr ? 'عينة جبنة صافي جولد مبشور (2 كجم)' : 'Safi GOLD Mozzarella Sample (2 kg)'}</div>
                          <div className={`text-[10px] ${mutedCls}`}>{isAr ? 'قسم المشتريات — فندق شيراتون' : 'Sheraton Procurement'}</div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          {isAr ? 'قيد التقييم' : 'Pending Review'}
                        </span>
                      </div>
                      <div className={`p-3 rounded-lg flex items-center justify-between ${subCardCls}`}>
                        <div>
                          <div className={`font-bold ${headingCls}`}>{isAr ? 'عينة شاي فاخر وبن تركي' : 'Premium Tea & Turkish Coffee Box'}</div>
                          <div className={`text-[10px] ${mutedCls}`}>{isAr ? 'كارفور سيتي سنتر' : 'Carrefour City Centre'}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#00203F] text-[#36ECDE] border border-[#36ECDE]/40 font-bold">
                          {isAr ? 'تمت الموافقة ✓' : 'Approved ✓'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`mt-4 pt-3 border-t text-[11px] ${dividerCls} ${mutedCls}`}>
                    {isAr ? 'تحويل فوري للعينة المعتمدة إلى أمر بيع خاضع لقفل الائتمان' : '1-Click conversion from sample to credit-checked order'}
                  </div>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: إدارة قاعدة عملاء الهايبرماركتس والموزعين، متابعة العينات (Sample Box) وعروض الأسعار، قفل الحد الأدنى للسعر والخصومات الاستثنائية، سجل المرتجعات، ومستهدفات المبيعات.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: hypermarket & distributor client database, Sample Box & quotation pipeline, minimum-price margin lock & exceptional discounts, sales returns log, and sales targets.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 06: QC & DELIVERY                                  */}
          {/* ========================================================= */}
          {activeTab === 'qc' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '06. الجودة والتسليم (Pre-Dispatch QC & Mobile POD)' : '06. Pre-Dispatch QC & Digital POD'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'يتطلب الخروج شرطين مترابطين: (أ) اعتماد الجودة الـ 4 + (ب) سلامة الائتمان، ثم تُرحّل الفاتورة الآجلة لقسم 07'
                        : 'Dispatch requires BOTH: (a) 4 QC checks + (b) Cleared Credit (05/08), then posts Credit Invoice to Dept 07'}
                    </p>
                  </div>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border self-start sm:self-auto ${
                    isCreditCleared
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : 'bg-rose-600/20 text-rose-300 border-rose-500/50'
                  }`}
                >
                  {isCreditCleared ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>
                    {isCreditCleared
                      ? isAr
                        ? '✅ الائتمان معتمد (من قسم 05/08)'
                        : '✅ Credit Cleared (Dept 05/08)'
                      : isAr
                      ? '🔒 الائتمان موقوف في قسم 05'
                      : '🔒 Credit Locked in Dept 05'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 font-arabic-heading ${headingCls}`}>
                        <FileText className={`w-4 h-4 ${accentTextCls}`} />
                        <span>{isAr ? 'فحص الجودة قبل خروج الشحنة' : 'Pre-Dispatch QC Checklist'}</span>
                      </h4>
                      <span className={`text-xs font-mono-numbers ${mutedCls}`}>DISP-2026-044</span>
                    </div>

                    <div className="space-y-2.5 mb-4">
                      {[
                        { key: 'seal' as const, label: isAr ? '١. سلامة لحام الأكياس والتعبئة المفرغة' : '1. Pouch Seal & Vacuum Integrity' },
                        { key: 'weight' as const, label: isAr ? '٢. معايرة الوزن الصافي للعبوات' : '2. Net Weight Calibration' },
                        { key: 'temperature' as const, label: isAr ? '٣. مطابقة حرارة براد سيارة النقل (3.5°م)' : '3. Reefer Truck Temp (3.5°C)' },
                        { key: 'organoleptic' as const, label: isAr ? '٤. فحص العينة المحفوظة والباركود' : '4. Barcode & Retained Sample Audit' },
                      ].map((item) => (
                        <div
                          key={item.key}
                          onClick={() => toggleQcCheck(item.key)}
                          className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer ${
                            qcChecks[item.key] ? accentSoftBoxCls : subCardCls
                          }`}
                        >
                          <span className={`text-xs sm:text-sm font-semibold ${headingCls}`}>{item.label}</span>
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              qcChecks[item.key]
                                ? isDark
                                  ? 'bg-[#36ECDE] text-[#00203F]'
                                  : 'bg-[#0F766E] text-white'
                                : 'bg-slate-600/30 text-slate-400'
                            }`}
                          >
                            {qcChecks[item.key] && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      ))}
                    </div>

                    {allQcPassed && !isCreditCleared && (
                      <div className="mb-4 p-3 rounded-lg bg-rose-600/20 border border-rose-500 text-xs space-y-2">
                        <div className="font-bold text-rose-300">
                          {isAr
                            ? '⛔ الفحص الفني سليم لكن الشحنة موقوفة (قفل الائتمان في قسم 05)'
                            : '⛔ Technical QC Passed — Shipment Blocked by Credit Lock in Dept 05'}
                        </div>
                        <button
                          onClick={() => triggerCrossJump('sales')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] font-bold cursor-pointer"
                        >
                          <span>{isAr ? 'مراجعة قفل الائتمان في قسم 05' : 'Review Credit Lock in Dept 05'}</span>
                          <JumpArrow className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    disabled={!allQcPassed || !isCreditCleared}
                    onClick={handleIssueDispatchClick}
                    className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors duration-100 ${
                      dispatchIssued && allQcPassed && isCreditCleared
                        ? 'bg-emerald-600 text-white cursor-pointer'
                        : allQcPassed && isCreditCleared
                        ? `${primaryBtnCls} cursor-pointer shadow-sm`
                        : 'bg-slate-600/40 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {dispatchIssued && allQcPassed && isCreditCleared ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{isAr ? '✅ تم الإفراج الفني وإصدار إذن الشحن' : '✅ Released & Dispatch Note Issued'}</span>
                      </>
                    ) : !allQcPassed ? (
                      <>
                        <Lock className="w-4 h-4 shrink-0" />
                        <span>{isAr ? '🔒 معلّق — بانتظار استيفاء فحص الجودة' : '🔒 Pending — Awaiting Full QC Inspection'}</span>
                      </>
                    ) : !isCreditCleared ? (
                      <>
                        <Lock className="w-4 h-4 shrink-0" />
                        <span>{isAr ? '🔒 موقوف ائتمانياً — بانتظار اعتماد قسم 05 / 08' : '🔒 Credit Locked — Pending Dept 05 / 08'}</span>
                      </>
                    ) : (
                      <span>{isAr ? 'اعتماد الفحص الفني وإصدار إذن الشحن' : 'Approve QC & Issue Dispatch Note'}</span>
                    )}
                  </button>
                </div>

                {/* POD Photo Upload -> syncs Invoice to Finance AR (07) */}
                <div className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 font-arabic-heading ${headingCls}`}>
                        <Camera className={`w-4 h-4 ${accentTextCls}`} />
                        <span>{isAr ? 'إثبات التسليم الرقمي (Digital POD)' : 'Driver Mobile POD Upload'}</span>
                      </h4>
                      <span className="text-xs font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded border border-[#36ECDE]/30">
                        GPS WATERMARK
                      </span>
                    </div>

                    <div className={`p-4 rounded-xl text-center mb-4 ${subCardCls}`}>
                      <div
                        className={`border-2 border-dashed rounded-lg p-5 flex flex-col items-center justify-center ${
                          podUploaded ? 'border-emerald-500 bg-emerald-500/10' : dividerCls
                        }`}
                      >
                        <Upload className={`w-7 h-7 mb-2 ${podUploaded ? 'text-emerald-400' : accentTextCls}`} />
                        <span className={`text-xs font-bold block font-arabic-heading ${headingCls}`}>
                          {podUploaded
                            ? isAr
                              ? '✓ تم إرفاق صورة الفاتورة الموقعة ومختومة من المستلم'
                              : '✓ Signed & Stamped Store Delivery Photo Attached'
                            : isAr
                            ? `سند تسليم: ${currentClient.nameAr}`
                            : `Delivery Receipt: ${currentClient.nameEn}`}
                        </span>
                        <span className={`text-[10px] block mt-1 ${mutedCls}`}>
                          {isAr ? 'توقيع المستلم + ختم المتجر + إحداثيات الموقع' : 'Receiver Signature + Store Stamp + GPS'}
                        </span>
                      </div>

                      <div className={`mt-3 flex items-center justify-between text-[10px] font-mono-numbers px-2.5 py-1.5 rounded ${cardCls}`}>
                        <div className={`flex items-center gap-1 font-bold ${accentTextCls}`}>
                          <MapPin className="w-3 h-3" />
                          <span>23.518° N, 58.423° E</span>
                        </div>
                        <span className="font-bold">2026-12-03 14:15:09</span>
                      </div>
                    </div>

                    {dispatchIssued && podUploaded && (
                      <div className="mb-3 p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-xs space-y-2">
                        <div className="font-bold">
                          {isAr
                            ? '✅ تم التسليم — أُرسلت الفاتورة الآجلة (#INV-2026-044) لقسم 07 (المالية)'
                            : '✅ Delivered — Credit Invoice (#INV-2026-044) Posted to Dept 07 (Finance)'}
                        </div>
                        <button
                          onClick={() => triggerCrossJump('accounting')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold cursor-pointer"
                        >
                          <span>{isAr ? 'الانتقال لقسم 07 (المالية والذمم AR)' : 'Open Dept 07 (Finance & AR)'}</span>
                          <JumpArrow className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleTogglePodUpload}
                    className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-bold text-xs bg-[#00203F] hover:bg-[#002d58] text-[#36ECDE] border border-[#36ECDE]/40 transition-colors duration-100 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>
                      {podUploaded
                        ? isAr
                          ? 'إزالة وإعادة التقاط صورة التسليم (POD)'
                          : 'Clear & Re-attach POD Photo'
                        : isAr
                        ? 'التقاط وإرفاق صورة التسليم (POD)'
                        : 'Capture & Attach Signed POD Photo'}
                    </span>
                  </button>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: فحص الخامات ومواد التعبئة الواردة، تعليق وإفراج الدفعات (Batch Hold & Release)، مطابقة مواصفات التغليف (GSO)، تتبع خطوط التوزيع، وأرشيف إثباتات التسليم (POD).'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: incoming raw material & packaging inspection, Batch Hold & Release, GSO packaging specification compliance, distribution route tracking, and signed POD archive.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 07: FINANCE, 3-WAY MATCH & AR COLLECTIONS          */}
          {/* ========================================================= */}
          {activeTab === 'accounting' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '07. المالية والحسابات المتكاملة (Zero-Excel Finance)' : '07. Integrated Finance & Accounting (Zero Excel)'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'تكلفة 5 خطوط، المطابقة الثلاثية الحية، النقدية اليومية، وجدول الفواتير الآجلة والتحصيل (AR)'
                        : '5-Line Costing, Live 3-Way Match, Cash In/Out Ledger, and Credit Invoices & Collections (AR)'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>{isAr ? 'تكلفة 5 خطوط إنتاج — صفر إكسيل' : '5 Production Lines — Zero Excel'}</span>
                </div>
              </div>

              {/* Dynamic Costing across 5 Production Lines */}
              <div className={`p-5 rounded-xl ${cardCls}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? 'جدول التكلفة الديناميكية عبر 5 خطوط إنتاج' : 'Dynamic Costing Table across 5 Production Lines'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-bold bg-[#00203F] text-[#36ECDE] px-2.5 py-1 rounded-md border border-white/10 self-start sm:self-auto">
                    {isAr ? '5 خطوط إنتاج' : '5 Production Lines'}
                  </span>
                </div>

                <div className={`overflow-x-auto no-scrollbar border rounded-lg ${dividerCls}`}>
                  <table className="w-full text-xs text-start min-w-[700px]">
                    <thead>
                      <tr className={`border-b font-bold ${isDark ? 'bg-[#001529] border-white/10 text-[#36ECDE]' : 'bg-[#E6E9EC]/60 border-[#E6E9EC] text-[#00203F]'}`}>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'خط الإنتاج' : 'Production Line'}</th>
                        <th className="py-2.5 px-2 text-center">{isAr ? 'الخامات' : 'Raw Mat'}</th>
                        <th className="py-2.5 px-2 text-center">{isAr ? 'التغليف' : 'Pack'}</th>
                        <th className="py-2.5 px-2 text-center">{isAr ? 'الهالك %' : 'Scrap %'}</th>
                        <th className="py-2.5 px-2 text-center">{isAr ? 'المصاريف' : 'Overhead'}</th>
                        <th className={`py-2.5 px-2 text-center font-extrabold ${isDark ? 'bg-[#36ECDE]/20' : 'bg-[#CCFBF1] text-[#0F766E]'}`}>
                          {isAr ? 'تكلفة الوحدة' : 'Unit Cost'}
                        </th>
                        <th className="py-2.5 px-2 text-center">{isAr ? 'سعر الجملة' : 'Wholesale'}</th>
                        <th className="py-2.5 px-3 text-center font-bold">{isAr ? 'هامش الربح' : 'Margin %'}</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y font-mono-numbers ${isDark ? 'divide-white/10' : 'divide-[#E6E9EC]'}`}>
                      {PRODUCTION_LINES_DATA.map((item) => (
                        <tr key={item.id}>
                          <td className={`py-3 px-3 font-sans font-bold ${headingCls}`}>
                            <div>{item.name[lang]}</div>
                            <span className={`text-[10px] font-normal ${mutedCls}`}>{item.status[lang]}</span>
                          </td>
                          <td className="py-3 px-2 text-center">{item.rawMaterial.toFixed(3)}</td>
                          <td className="py-3 px-2 text-center">{item.packaging.toFixed(3)}</td>
                          <td className="py-3 px-2 text-center text-rose-400 font-semibold">{item.scrapPct}%</td>
                          <td className="py-3 px-2 text-center">{item.overhead.toFixed(3)}</td>
                          <td className={`py-3 px-2 text-center font-extrabold ${isDark ? 'bg-[#36ECDE]/15' : 'bg-[#CCFBF1]/70 text-[#0F766E]'}`}>
                            {item.unitCost.toFixed(3)} {isAr ? 'ر.ع.' : 'OMR'}
                          </td>
                          <td className="py-3 px-2 text-center">{item.wholesalePrice.toFixed(3)}</td>
                          <td className="py-3 px-3 text-center font-bold text-emerald-500">
                            {item.grossMarginPct.toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CREDIT INVOICES & COLLECTIONS (AR) MINI-TABLE */}
              <div className={`p-5 rounded-xl ${cardCls}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Receipt className={`w-4 h-4 ${accentTextCls}`} />
                    <h4 className={`text-sm sm:text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? 'الفواتير الآجلة والتحصيل (الذمم المدينة AR)' : 'Credit Invoices & Collections (AR)'}
                    </h4>
                  </div>
                  <span className={`text-[11px] font-semibold ${mutedCls}`}>
                    {isAr
                      ? 'تصل تلقائياً من مبيعات 05 + تسليم POD في 06 — وتُضاف للنقدية عند التحصيل'
                      : 'Auto-posted from Dept 05 Orders + Dept 06 POD — converts to Cash In upon collection'}
                  </span>
                </div>

                <div className={`overflow-x-auto no-scrollbar border rounded-lg ${dividerCls}`}>
                  <table className="w-full text-xs text-start min-w-[600px]">
                    <thead>
                      <tr className={`border-b font-bold ${isDark ? 'bg-[#001529] border-white/10 text-[#36ECDE]' : 'bg-[#E6E9EC]/60 border-[#E6E9EC] text-[#00203F]'}`}>
                        <th className="py-2 px-3 text-start">{isAr ? 'رقم الفاتورة' : 'Invoice #'}</th>
                        <th className="py-2 px-3 text-start">{isAr ? 'العميل' : 'Customer'}</th>
                        <th className="py-2 px-2 text-center">{isAr ? 'المصدر' : 'Source'}</th>
                        <th className="py-2 px-2 text-center">{isAr ? 'الاستحقاق' : 'Due Date'}</th>
                        <th className="py-2 px-2 text-center">{isAr ? 'المبلغ' : 'Amount'}</th>
                        <th className="py-2 px-3 text-center">{isAr ? 'إجراء التحصيل' : 'Collection'}</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-white/10' : 'divide-[#E6E9EC]'}`}>
                      {arInvoices.map((inv) => (
                        <tr key={inv.id}>
                          <td className={`py-2.5 px-3 font-mono-numbers font-bold ${accentTextCls}`}>{inv.id}</td>
                          <td className={`py-2.5 px-3 font-bold ${headingCls}`}>{isAr ? inv.clientAr : inv.clientEn}</td>
                          <td className="py-2.5 px-2 text-center font-mono-numbers text-[11px]">{inv.sourceTag}</td>
                          <td className="py-2.5 px-2 text-center font-mono-numbers">
                            {isAr ? `${inv.dueInDays} يوم` : `${inv.dueInDays} days`}
                          </td>
                          <td className="py-2.5 px-2 text-center font-mono-numbers font-extrabold">
                            {inv.amount.toLocaleString()} OMR
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            {inv.collected ? (
                              <div className="inline-flex items-center justify-center gap-1.5">
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-600 text-white text-[11px] font-bold">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>{isAr ? 'محصّلة (نقدية +)' : 'Collected (+Cash In)'}</span>
                                </span>
                                <button
                                  onClick={() => handleToggleArInvoiceCollection(inv.id)}
                                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                                    isDark
                                      ? 'bg-white/10 hover:bg-rose-500/20 text-rose-300 border-rose-500/40'
                                      : 'bg-slate-100 hover:bg-rose-50 text-rose-700 border-rose-300'
                                  }`}
                                >
                                  <Undo2 className="w-3 h-3" />
                                  <span>{isAr ? 'تراجع عن التحصيل' : 'Undo'}</span>
                                </button>
                              </div>
                            ) : (
                                <button
                                  onClick={() => handleToggleArInvoiceCollection(inv.id)}
                                  className={`px-3 py-1 rounded text-[11px] font-extrabold cursor-pointer ${primaryBtnCls}`}
                                >
                                  {isAr ? 'تسجيل تحصيل' : 'Record Collection'}
                                </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* LIVE 3-WAY MATCH */}
                <div className={`p-5 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-sm sm:text-base font-bold flex items-center gap-2 font-arabic-heading ${headingCls}`}>
                        <ShieldAlert className={`w-4 h-4 ${accentTextCls}`} />
                        <span>
                          {isAr ? (
                            <>
                              المطابقة الثلاثية الحية (<span dir="ltr" className="inline-block">Live 3-Way Match</span>)
                            </>
                          ) : (
                            'Live Shared-State 3-Way Match'
                          )}
                        </span>
                      </h4>
                      <span className={`text-xs font-mono-numbers ${mutedCls}`}>#PR-2026-108</span>
                    </div>

                    <div className="space-y-2.5 mb-4">
                      <div className={`p-3 rounded-lg border flex flex-wrap items-center justify-between gap-2 ${isPoVerified ? accentSoftBoxCls : subCardCls}`}>
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              isPoVerified
                                ? isDark
                                  ? 'bg-[#36ECDE] text-[#00203F]'
                                  : 'bg-[#0F766E] text-white'
                                : 'bg-slate-600/30 text-slate-400'
                            }`}
                          >
                            {isPoVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className={`text-xs font-semibold ${headingCls}`}>
                              {isAr ? '١. أمر الشراء المعتمد PO (من قسم 03 / 08)' : '1. Approved PO (from Dept 03 / 08)'}
                            </div>
                            <span className={`text-[10px] ${mutedCls}`}>
                              {isPoVerified
                                ? isAr
                                  ? `معتمد (${prAmount.toLocaleString()} ر.ع.) ✓`
                                  : `Approved (${prAmount.toLocaleString()} OMR) ✓`
                                : poStatus === 'pending'
                                ? isAr
                                  ? 'معلّق عند الملاك في قسم 08'
                                  : 'Pending Owners in Dept 08'
                                : isAr
                                ? 'غير مرفوع بعد من قسم 03'
                                : 'Not issued yet in Dept 03'}
                            </span>
                          </div>
                        </div>
                        {!isPoVerified && (
                          <button
                            onClick={() => triggerCrossJump(poStatus === 'pending' ? 'owners' : 'purchasing')}
                            className="px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{poStatus === 'pending' ? (isAr ? 'اعتماد في 08' : 'Approve in 08') : (isAr ? 'اذهب لقسم 03' : 'Go to Dept 03')}</span>
                            <JumpArrow className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className={`p-3 rounded-lg border flex flex-wrap items-center justify-between gap-2 ${grnVerified ? accentSoftBoxCls : subCardCls}`}>
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              grnVerified
                                ? isDark
                                  ? 'bg-[#36ECDE] text-[#00203F]'
                                  : 'bg-[#0F766E] text-white'
                                : 'bg-slate-600/30 text-slate-400'
                            }`}
                          >
                            {grnVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <div className={`text-xs font-semibold ${headingCls}`}>
                              {isAr ? '٢. محضر استلام/صرف المخزن GRN (من قسم 02)' : '2. Warehouse GRN (from Dept 02)'}
                            </div>
                            <span className={`text-[10px] ${mutedCls}`}>
                              {grnVerified
                                ? isAr
                                  ? `موثّق (${issuedRawQty.toLocaleString()} كجم) ✓`
                                  : `Verified (${issuedRawQty.toLocaleString()} kg) ✓`
                                : isAr
                                ? 'بانتظار توثيق الصرف/الاستلام في قسم 02'
                                : 'Awaiting batch issuance/GRN in Dept 02'}
                            </span>
                          </div>
                        </div>
                        {!grnVerified && (
                          <button
                            onClick={() => triggerCrossJump('inventory')}
                            className="px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{isAr ? 'اذهب لقسم 02' : 'Go to Dept 02'}</span>
                            <JumpArrow className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div
                        onClick={() => setInvoiceVerified(!invoiceVerified)}
                        className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer ${
                          invoiceVerified ? accentSoftBoxCls : subCardCls
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center ${
                              invoiceVerified
                                ? isDark
                                  ? 'bg-[#36ECDE] text-[#00203F]'
                                  : 'bg-[#0F766E] text-white'
                                : 'bg-slate-600/30 text-slate-400'
                            }`}
                          >
                            {invoiceVerified && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className={`text-xs font-semibold ${headingCls}`}>
                            {isAr ? '٣. فاتورة المورد الضريبية (5% VAT Tax Invoice)' : '3. Supplier Tax Invoice (VAT 5%)'}
                          </span>
                        </div>
                        <span className="text-xs font-mono-numbers font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded">
                          {invoiceVerified ? (isAr ? 'مطابقة ✓' : 'Verified ✓') : isAr ? 'اضغط للتأكيد' : 'Click to Verify'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={!isThreeWayMatched || paymentApproved}
                    onClick={handleApproveVendorPayment}
                    className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors duration-100 ${
                      paymentApproved
                        ? 'bg-emerald-600 text-white'
                        : isThreeWayMatched
                        ? `${primaryBtnCls} cursor-pointer shadow-sm`
                        : 'bg-slate-600/40 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {paymentApproved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{isAr ? '✓ تم اعتماد الصرف وتحديث النقدية في قسم 08' : '✓ Payment Approved & Synced to Dept 08 P&L'}</span>
                      </>
                    ) : isThreeWayMatched ? (
                      <span>{isAr ? `اعتماد الصرف (${prAmount.toLocaleString()} ر.ع.)` : `Approve Payment (${prAmount.toLocaleString()} OMR)`}</span>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>{isAr ? '🔒 بانتظار اكتمال المطابقة الثلاثية' : '🔒 Locked — Awaiting Complete 3-Way Match'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Live Cash In / Out Ledger */}
                <div className={`p-5 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <h4 className={`text-sm sm:text-base font-bold mb-3 font-arabic-heading ${headingCls}`}>
                      {isAr ? 'تسجيل النقدية اليومي الحي (Daily Cash In/Out)' : 'Interactive Daily Cash In/Out Ledger'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                      <select
                        value={cashType}
                        onChange={(e) => setCashType(e.target.value as 'in' | 'out')}
                        className={`px-2.5 py-2 rounded-lg text-xs font-bold ${inputCls}`}
                      >
                        <option value="in">{isAr ? 'مقبوضات (+)' : 'Cash In (+)'}</option>
                        <option value="out">{isAr ? 'مدفوعات (-)' : 'Cash Out (-)'}</option>
                      </select>
                      <input
                        type="text"
                        value={cashDesc}
                        onChange={(e) => setCashDesc(e.target.value)}
                        placeholder={isAr ? 'البيان' : 'Description'}
                        className={`px-2.5 py-2 rounded-lg text-xs ${inputCls}`}
                      />
                      <input
                        type="text"
                        inputMode="decimal"
                        value={cashAmountStr}
                        onChange={(e) => setCashAmountStr(e.target.value)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-mono-numbers ${inputCls}`}
                      />
                    </div>
                    <button
                      onClick={handleAddCashEntry}
                      className={`w-full mb-4 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors duration-100 cursor-pointer ${primaryBtnCls}`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تسجيل الحركة في الدفتر (Zero Excel)' : 'Log Cash Entry (Zero Excel)'}</span>
                    </button>

                    <div className={`p-3 rounded-lg space-y-1.5 text-xs font-mono-numbers ${subCardCls}`}>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'إجمالي المقبوضات:' : 'Total Cash In:'}</span>
                        <span className="text-emerald-500 font-bold">{totalCashIn.toLocaleString()} OMR</span>
                      </div>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'إجمالي المدفوعات:' : 'Total Cash Out:'}</span>
                        <span className="text-rose-400 font-bold">{totalCashOut.toLocaleString()} OMR</span>
                      </div>
                      <div className={`flex justify-between border-t pt-1.5 font-sans ${dividerCls}`}>
                        <span className="font-bold">{isAr ? 'صافي التشغيل اليومي (يظهر في 08):' : 'Net Operating Cash (Synced to 08):'}</span>
                        <span className="text-[#36ECDE] bg-[#00203F] px-2 rounded font-extrabold">
                          {netCash >= 0 ? `+${netCash.toLocaleString()}` : netCash.toLocaleString()} OMR
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: كشوف حساب الموردين والعملاء، توزيع المصاريف غير المباشرة شهرياً على الخطوط الخمسة، أعمار الديون (AR Aging)، التسويات البنكية والعُهد، وتقارير جاهزة لمكتب الضرائب (VAT).'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: vendor & customer ledger statements, monthly overhead allocation across the 5 lines, AR Aging schedules, bank & petty cash reconciliations, and Oman Tax Authority VAT-ready reports.'}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* SCREEN 08: OWNERS & GM (LEGEND + RADAR + READ-ONLY MODAL) */}
          {/* ========================================================= */}
          {activeTab === 'owners' && (
            <div className="space-y-6">
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl gap-3 ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#00203F] text-[#36ECDE] border border-white/10 font-bold">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? '08. شاشة الملاك والمدير العام (Executive Portal)' : '08. Executive Owners & GM Portal'}
                    </h3>
                    <p className={`text-xs ${isDark ? 'text-[#E6E9EC]' : 'text-[#2F2F2F]'}`}>
                      {isAr
                        ? 'الرادار الحي، ملخص الهالك للقراءة فقط، صندوق الاعتمادات الموحد مع الملاحظات، وصافي السيولة'
                        : 'Live Radar, Read-Only Scrap Modal, Unified Approvals Queue with Decision Notes, and Cash Summary'}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00203F] text-[#36ECDE] text-xs font-semibold border border-[#36ECDE]/30 self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5 text-[#36ECDE]" />
                  <span>
                    {isAr
                      ? `طلبات معلّقة الآن: ${pendingCount}`
                      : `Pending Approvals: ${pendingCount}`}
                  </span>
                </div>
              </div>

              {/* COLOR LEGEND ABOVE LIVE RADAR */}
              <div className={`px-3 py-2 rounded-lg text-xs font-semibold flex flex-wrap items-center justify-between gap-2 ${subCardCls}`}>
                <span>
                  {isAr
                    ? 'دلالة الألوان: 🟢 سليم ومكتمل · 🟡 معلّق بانتظار اعتماد · 🔴 تنبيه أو قفل حوكمة'
                    : 'Status Legend: 🟢 Healthy / Complete · 🟡 Pending Approval · 🔴 Alert / Governance Lock'}
                </span>
                <span className="text-[11px] opacity-75">
                  {isAr ? '(مؤشر الإنتاج يفتح ملخصاً للقراءة فقط)' : '(Production pill opens read-only scrap summary)'}
                </span>
              </div>

              {/* LIVE PARALLEL FACTORY RADAR */}
              <div className={`p-4 sm:p-5 rounded-xl border-2 ${isDark ? 'bg-[#001529] border-[#36ECDE]/40' : 'bg-[#00203F] border-[#00203F] text-white'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-[#36ECDE] animate-pulse" />
                    <h4 className="text-sm sm:text-base font-bold text-white font-arabic-heading">
                      {isAr ? 'نبض المصنع المتوازي الآن (Live Parallel Factory Radar)' : 'Live Parallel Factory Radar'}
                    </h4>
                  </div>
                  <span className="text-[11px] font-semibold text-[#36ECDE]">
                    {isAr ? 'يتحدث لحظياً مع حركات الأقسام 01–07' : 'Updates live from Depts 01–07'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {radarPills.map((pill) => (
                    <button
                      key={pill.dept}
                      onClick={() =>
                        pill.opensScrapModal ? setScrapModalOpen(true) : triggerCrossJump(pill.dept)
                      }
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors duration-100 cursor-pointer ${pill.tone}`}
                    >
                      {pill.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* READ-ONLY EXECUTIVE SCRAP SUMMARY MODAL */}
              {scrapModalOpen && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                  role="dialog"
                  aria-modal="true"
                >
                  <div className={`w-full max-w-lg rounded-2xl border-2 border-[#36ECDE] p-6 shadow-2xl ${cardCls}`}>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-[#36ECDE]" />
                        <h4 className={`text-base font-extrabold font-arabic-heading ${headingCls}`}>
                          {isAr ? 'ملخص الهالك التنفيذي (للقراءة فقط)' : 'Read-Only Executive Scrap Summary'}
                        </h4>
                      </div>
                      <button
                        onClick={() => setScrapModalOpen(false)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                        aria-label="Close"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs sm:text-sm mb-5">
                      <div className={`p-3 rounded-lg flex justify-between ${subCardCls}`}>
                        <span className={mutedCls}>{isAr ? 'رقم أمر التشغيل:' : 'Job Order #:'}</span>
                        <span className="font-mono-numbers font-bold">{batchCode}</span>
                      </div>
                      <div className={`p-3 rounded-lg flex justify-between ${subCardCls}`}>
                        <span className={mutedCls}>{isAr ? 'خط الإنتاج:' : 'Production Line:'}</span>
                        <span className="font-bold">
                          {PRODUCTION_LINES_DATA.find((l) => l.id === selectedProductionLine)?.name[lang]}
                        </span>
                      </div>
                      <div className={`p-3 rounded-lg flex justify-between ${subCardCls}`}>
                        <span className={mutedCls}>{isAr ? 'المنصرف من المخزن (قسم 02):' : 'Warehouse Issued Qty (Dept 02):'}</span>
                        <span className="font-mono-numbers font-bold">{issuedRawQty.toLocaleString()} kg</span>
                      </div>
                      <div className={`p-3 rounded-lg flex justify-between ${subCardCls}`}>
                        <span className={mutedCls}>{isAr ? 'الإنتاج السليم الفعلي (قسم 04):' : 'Actual Good Output (Dept 04):'}</span>
                        <span className="font-mono-numbers font-bold">{outputQty.toLocaleString()} kg</span>
                      </div>
                      <div className={`p-3 rounded-lg flex justify-between border ${isScrapExceeded ? 'bg-rose-600/20 border-rose-500 text-rose-300' : 'bg-emerald-500/20 border-emerald-500 text-emerald-300'}`}>
                        <span className="font-bold">{isAr ? 'نسبة الهالك الفعلية:' : 'Actual Scrap %:'}</span>
                        <span className="font-mono-numbers font-black text-base">{computedScrapPct.toFixed(1)}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[11px] font-semibold ${mutedCls}`}>
                        {isAr
                          ? '🔒 عرض تنفيذي موثّق للقراءة فقط — مستمد تلقائياً من سجل الإنتاج والمخزون'
                          : '🔒 Verified Executive Read-Only Report — Auto-synced from Production & Warehouse'}
                      </span>
                      <button
                        onClick={() => setScrapModalOpen(false)}
                        className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}
                      >
                        {isAr ? 'إغلاق' : 'Close'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* UNIFIED APPROVALS QUEUE STATUS SUMMARY + LIVE CASH & AUDIT TRAIL */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`lg:col-span-2 p-5 sm:p-6 rounded-xl space-y-4 ${cardCls}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className={`text-sm sm:text-base font-bold font-arabic-heading ${headingCls}`}>
                      {isAr ? 'صندوق الاعتمادات الموحد (01 الرواتب · 03 المشتريات والموردين · 05 الائتمان)' : 'Unified Approvals Queue (01 Payroll · 03 Purchasing & Vendor · 05 Credit)'}
                    </h4>
                    <span className="font-mono-numbers text-xs px-2.5 py-0.5 rounded bg-[#00203F] text-[#36ECDE] font-bold">
                      {pendingCount} {isAr ? 'معلّق' : 'Pending'}
                    </span>
                  </div>

                  {/* A: Purchasing DoA (#PR-2026-108) */}
                  <div className={`p-4 rounded-xl border ${poStatus === 'pending' ? amberSoftBoxCls : subCardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className={`text-xs sm:text-sm font-bold ${headingCls}`}>
                        {isAr ? '03 · طلب شراء (#PR-2026-108)' : '03 · Purchase Request (#PR-2026-108)'}
                      </span>
                      <span className="font-mono-numbers text-xs font-extrabold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded">
                        {prAmount.toLocaleString()} OMR
                      </span>
                    </div>
                    <p className={`text-xs mb-2.5 ${mutedCls}`}>
                      {isAr ? prMaterialNames[prMaterial]?.ar : prMaterialNames[prMaterial]?.en} ({prQty} {isAr ? 'وحدة' : 'units'})
                    </p>
                    {poStatus === 'pending' ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={poNoteDraft}
                          onChange={(e) => setPoNoteDraft(e.target.value)}
                          placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={handleApprovePOFromOwners} className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}>
                            {isAr ? 'اعتماد ✓' : 'Approve ✓'}
                          </button>
                          <button onClick={handleRejectPOFromOwners} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white cursor-pointer">
                            {isAr ? 'رفض ✕' : 'Reject ✕'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className={poStatus === 'approved' ? 'text-emerald-400' : poStatus === 'rejected' ? 'text-rose-400' : mutedCls}>
                          {poStatus === 'approved'
                            ? isAr
                              ? '✅ معتمد (مفتوح في قسم 03 و 07)'
                              : '✅ Approved (03 & 07)'
                            : poStatus === 'rejected'
                            ? isAr
                              ? `✕ مرفوض${poDecisionNote ? ` — ${poDecisionNote}` : ''}`
                              : `✕ Rejected${poDecisionNote ? ` — ${poDecisionNote}` : ''}`
                            : isAr
                            ? 'مسودة في قسم 03'
                            : 'Draft in Dept 03'}
                        </span>
                        <button onClick={() => triggerCrossJump('purchasing')} className="px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] cursor-pointer">
                          {isAr ? 'فتح 03' : 'Open 03'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* B: Vendor Registration Request (03) */}
                  {vendorStatus === 'pending' && (
                    <div className={`p-4 rounded-xl border ${amberSoftBoxCls}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className={`text-xs sm:text-sm font-bold ${headingCls}`}>
                          {isAr ? `03 · اعتماد مورد غير مسجل: ${unregisteredVendorName}` : `03 · Vendor Registration: ${unregisteredVendorName}`}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={vendorNoteDraft}
                          onChange={(e) => setVendorNoteDraft(e.target.value)}
                          placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={handleApproveVendorFromOwners} className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}>
                            {isAr ? 'اعتماد ✓' : 'Approve ✓'}
                          </button>
                          <button onClick={handleRejectVendorFromOwners} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white cursor-pointer">
                            {isAr ? 'رفض ✕' : 'Reject ✕'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* C: Credit Exception (05) */}
                  <div className={`p-4 rounded-xl border ${creditStatus === 'pending' ? amberSoftBoxCls : subCardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className={`text-xs sm:text-sm font-bold ${headingCls}`}>
                        {isAr ? '05 · طلب استثناء الحد الائتماني' : '05 · Credit Limit Exception'}
                      </span>
                      <span className="font-mono-numbers text-xs font-extrabold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded">
                        {salesOrderAmount.toLocaleString()} OMR
                      </span>
                    </div>
                    <p className={`text-xs mb-2.5 ${mutedCls}`}>{isAr ? currentClient.nameAr : currentClient.nameEn}</p>
                    {creditStatus === 'pending' ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={creditNoteDraft}
                          onChange={(e) => setCreditNoteDraft(e.target.value)}
                          placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={handleApproveCreditFromOwners} className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}>
                            {isAr ? 'اعتماد ✓' : 'Approve ✓'}
                          </button>
                          <button onClick={handleRejectCreditFromOwners} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white cursor-pointer">
                            {isAr ? 'رفض ✕' : 'Reject ✕'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className={isCreditCleared ? 'text-emerald-400' : 'text-rose-400'}>
                          {isCreditCleared
                            ? isAr
                              ? '✅ معتمد (سالك في 05 و 06)'
                              : '✅ Cleared (05 & 06)'
                            : creditStatus === 'rejected'
                            ? isAr
                              ? `✕ مرفوض${creditDecisionNote ? ` — ${creditDecisionNote}` : ''}`
                              : `✕ Rejected${creditDecisionNote ? ` — ${creditDecisionNote}` : ''}`
                            : isAr
                            ? '🔒 مقفل في قسم 05'
                            : '🔒 Locked in Dept 05'}
                        </span>
                        <button onClick={() => triggerCrossJump('sales')} className="px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] cursor-pointer">
                          {isAr ? 'فتح 05' : 'Open 05'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* D: WPS Payroll Approval (01) */}
                  <div className={`p-4 rounded-xl border ${payrollStatus === 'pending' ? amberSoftBoxCls : subCardCls}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className={`text-xs sm:text-sm font-bold ${headingCls}`}>
                        {isAr ? '01 · كشف الرواتب وحوافز الهالك (#WPS-2026-W48)' : '01 · WPS Payroll & Bonus (#WPS-2026-W48)'}
                      </span>
                      <span className="font-mono-numbers text-xs font-extrabold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded">
                        {(4850 + calculatedWeeklyBonus).toLocaleString()} OMR
                      </span>
                    </div>
                    {payrollStatus === 'pending' ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={wpsNoteDraft}
                          onChange={(e) => setWpsNoteDraft(e.target.value)}
                          placeholder={isAr ? 'أضف ملاحظة أو سبب الرفض...' : 'Add note or rejection reason...'}
                          className={`flex-1 px-3 py-1.5 rounded-lg text-xs ${inputCls}`}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={handleApproveWpsFromOwners} className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${primaryBtnCls}`}>
                            {isAr ? 'اعتماد ✓' : 'Approve ✓'}
                          </button>
                          <button onClick={handleRejectWpsFromOwners} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white cursor-pointer">
                            {isAr ? 'رفض ✕' : 'Reject ✕'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className={payrollStatus === 'approved' ? 'text-emerald-400' : payrollStatus === 'rejected' ? 'text-rose-400' : mutedCls}>
                          {payrollStatus === 'approved'
                            ? isAr
                              ? '✅ معتمد للتحويل البنكي (مفتوح في قسم 01)'
                              : '✅ Approved (Unlocked in 01)'
                            : payrollStatus === 'rejected'
                            ? isAr
                              ? `✕ مرفوض${payrollDecisionNote ? ` — ${payrollDecisionNote}` : ''}`
                              : `✕ Rejected${payrollDecisionNote ? ` — ${payrollDecisionNote}` : ''}`
                            : isAr
                            ? 'مسودة في قسم 01'
                            : 'Draft in Dept 01'}
                        </span>
                        <button onClick={() => triggerCrossJump('hr')} className="px-2.5 py-1 rounded bg-[#00203F] text-[#36ECDE] text-[11px] cursor-pointer">
                          {isAr ? 'فتح 01' : 'Open 01'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Cash Summary + Audit Log */}
                <div className={`p-5 rounded-xl flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-xs sm:text-sm font-bold font-arabic-heading ${headingCls}`}>
                        {isAr ? 'ملخص السيولة اللحظي (من قسم 07)' : 'Live Cash & P&L (from Dept 07)'}
                      </h4>
                      <button
                        onClick={() => triggerCrossJump('accounting')}
                        className="text-[11px] font-bold text-[#36ECDE] bg-[#00203F] px-2 py-0.5 rounded cursor-pointer"
                      >
                        {isAr ? '07 ←' : '07 →'}
                      </button>
                    </div>
                    <div className={`p-3 rounded-lg space-y-1.5 text-xs font-mono-numbers mb-5 ${subCardCls}`}>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'المقبوضات:' : 'Cash In:'}</span>
                        <span className="text-emerald-500 font-bold">{totalCashIn.toLocaleString()} OMR</span>
                      </div>
                      <div className="flex justify-between font-sans">
                        <span className={mutedCls}>{isAr ? 'المدفوعات:' : 'Cash Out:'}</span>
                        <span className="text-rose-400 font-bold">{totalCashOut.toLocaleString()} OMR</span>
                      </div>
                      <div className={`flex justify-between border-t pt-1.5 font-sans ${dividerCls}`}>
                        <span className="font-bold">{isAr ? 'صافي النقدية:' : 'Net Cash:'}</span>
                        <span className="text-[#36ECDE] bg-[#00203F] px-2 rounded font-extrabold">
                          {netCash >= 0 ? `+${netCash.toLocaleString()}` : netCash.toLocaleString()} OMR
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-[#36ECDE]" />
                      <h4 className={`text-xs sm:text-sm font-bold font-arabic-heading ${headingCls}`}>
                        {isAr ? 'سجل التدقيق الحي (Immutable Audit Log)' : 'Live Immutable Audit Trail'}
                      </h4>
                    </div>
                    <div className="space-y-2.5 max-h-56 overflow-y-auto no-scrollbar">
                      {auditLogs.slice(0, 5).map((log) => (
                        <div key={log.id} className={`p-2.5 rounded-lg text-xs ${subCardCls}`}>
                          <div className={`flex items-center justify-between text-[10px] mb-1 ${mutedCls}`}>
                            <span className="font-mono-numbers text-[#36ECDE] bg-[#00203F] px-1.5 rounded font-bold">
                              {log.time}
                            </span>
                            <span className="font-bold">{isAr ? log.actorAr : log.actorEn}</span>
                          </div>
                          <p className="text-[11px] leading-snug">{isAr ? log.actionAr : log.actionEn}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={footnoteCls}>
                {isAr
                  ? 'ما يُعرض أعلاه هو مثال حي من مهام القسم، كما يحتوي القسم ويشمل كافة المهام الإضافية التالية: اعتماد الخصومات الاستثنائية وتعديل الأسعار، اعتماد إعدام التالف، سجل المخاطر وتنبيهات تراخيص المصنع وGSO، متابعة مؤشرات الأداء الشهرية (KPIs)، وصلاحية الاعتماد والشراء المباشر.'
                  : 'What is shown above is a live example from this department; this module also contains and covers all of the following additional operations: exceptional discount & price change approvals, damaged stock write-off sign-offs, factory risk & GSO/municipal license renewal alerts, monthly KPI scorecards, and direct approval & purchasing authority.'}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
