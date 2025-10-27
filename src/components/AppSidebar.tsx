import { useState, useMemo } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

// Types for menu items
interface SubMenuItem {
  title: string;
  url: string;
  icon: any;
  color: string;
  description: string;
  badge?: string;
}

interface MenuItem {
  title: string;
  url?: string;
  icon: any;
  color?: string;
  description: string;
  submenu?: SubMenuItem[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}
import {
  Settings,
  Building,
  Users,
  Palette,
  Database,
  Shield,
  Car,
  Sparkles,
  FileText,
  BarChart,
  Package,
  Calendar,
  CreditCard,
  Headphones,
  ChevronDown,
  ChevronLeft,
  Store,
  TrendingUp,
  Zap,
  Gem,
  Stars,
  Activity,
  DollarSign,
  Globe,
  Lock,
  ShoppingCart,
  CheckCircle,
  AlertTriangle,
  Award,
  Timer,
  Target,
  Bookmark,
  ArrowLeft,
  Receipt,
  Monitor,
  Clock,
  User,
  MessageSquare,
  Gift,
  Plus,
  Command,
  UserPlus,
  UserMinus,
  Bell,
  LogOut,
  HelpCircle,
  Languages,
  Moon,
  Sun,
  Shield as PrivacyIcon,
  Link,
  ExternalLink,
  Brain,
  Navigation2,
  Smartphone,
  Truck,
  Calculator,
  Receipt as ReceiptIcon,
  CreditCard as CreditCardIcon,
  FileText as FileTextIcon,
  Settings as AdminSettings,
  Archive,
  BarChart3,
  Building2,
  Wrench,
  TrendingUp as TrendingUpIcon,
  Trash2,
  Unlock,
  RotateCcw,
  Scale,
  GitCompare,
  FileCheck,
  Rocket,
  Video,
  Pill,
  Stethoscope,
  Heart,
  FlaskConical,
  Bot,
  LineChart,
  ClipboardCheck,
  Package2,
  Star
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Main menu structure for System Management only
const menuSections: MenuSection[] = [
  {
    title: "",
    items: [
      {
        title: "الرئيسية",
        url: "/dashboard",
        icon: TrendingUp,
        color: "bg-gradient-to-r from-cyan-400 to-teal-400",
        description: "نظرة عامة شاملة على أداء النظام"
      },
    ],
  },
  {
    title: "إدارة النظام",
    items: [
      {
        title: "إدارة النظام",
        icon: Settings,
        url: "/settings",
        color: "bg-gradient-to-r from-cyan-500 to-blue-500",
        description: "إعدادات النظام الشاملة",
        submenu: [
          { title: "بيانات الشركة", url: "/settings/company", icon: Building, color: "text-cyan-600", description: "معلومات الشركة الأساسية" },
          { title: "إدارة الفروع", url: "/settings/branches", icon: Building2, color: "text-teal-600", description: "إدارة فروع الشركة" },
          { title: "المستخدمون", url: "/settings/users", icon: Users, color: "text-blue-600", description: "إدارة المستخدمين" },
          { title: "الأدوار والصلاحيات", url: "/settings/roles", icon: Shield, color: "text-purple-600", description: "تحديد الصلاحيات" },
          { title: "إعدادات الثيمات", url: "/settings/themes", icon: Palette, color: "text-pink-600", description: "تخصيص مظهر النظام" },
          { title: "إعدادات النظام", url: "/settings/system", icon: Database, color: "text-indigo-600", description: "إعدادات النظام العامة" },
          { title: "الأجهزة الخارجية", url: "/settings/devices", icon: Monitor, color: "text-orange-600", description: "إدارة الأجهزة المتصلة" },
          { title: "الإعدادات المتقدمة", url: "/settings/advanced", icon: Settings, color: "text-gray-600", description: "إعدادات متقدمة للنظام" }
        ],
      },
    ],
  },
  {
    title: "الصيدلية",
    items: [
      {
        title: "إدارة الأدوية",
        icon: Pill,
        url: "/pharmacy/drugs",
        color: "bg-gradient-to-r from-blue-500 to-cyan-500",
        description: "إدارة الأدوية وقاعدة البيانات",
        submenu: [
          { title: "قاعدة بيانات الأدوية", url: "/pharmacy/drugs/management", icon: Database, color: "text-blue-600", description: "قاعدة بيانات الأدوية الشاملة" },
          { title: "تصنيف الأدوية", url: "/pharmacy/drugs/classification", icon: ClipboardCheck, color: "text-cyan-600", description: "تصنيف الأدوية العلمي" },
          { title: "المكونات الفعالة", url: "/pharmacy/drugs/ingredients", icon: FlaskConical, color: "text-indigo-600", description: "المكونات الكيميائية" },
          { title: "شركات الأدوية", url: "/pharmacy/drugs/manufacturers", icon: Building, color: "text-purple-600", description: "إدارة شركات الأدوية" },
          { title: "الأدوية البديلة", url: "/pharmacy/drugs/alternatives", icon: Bot, color: "text-green-600", description: "البدائل الدوائية" },
          { title: "التفاعلات الدوائية", url: "/pharmacy/drugs/interactions", icon: AlertTriangle, color: "text-red-600", description: "التحذيرات والتفاعلات" },
          { title: "إدارة تاريخ الصلاحية", url: "/pharmacy/drugs/expiry", icon: Timer, color: "text-orange-600", description: "تواريخ الانتهاء" },
          { title: "مسح الباركود", url: "/pharmacy/drugs/barcode", icon: Smartphone, color: "text-pink-600", description: "المسح السريع" }
        ],
      },
      {
        title: "المبيعات",
        icon: ShoppingCart,
        url: "/pharmacy/sales",
        color: "bg-gradient-to-r from-green-500 to-emerald-500",
        description: "إدارة المبيعات والفواتير",
        submenu: [
          { title: "فواتير المبيعات", url: "/pharmacy/sales/invoices", icon: Receipt, color: "text-green-600", description: "فواتير المبيعات" },
          { title: "الوصفات الطبية", url: "/pharmacy/sales/prescriptions", icon: Stethoscope, color: "text-emerald-600", description: "إدارة الوصفات" },
          { title: "بدون وصفة", url: "/pharmacy/sales/without-prescription", icon: Store, color: "text-teal-600", description: "المبيعات المباشرة" },
          { title: "مرتجعات المبيعات", url: "/pharmacy/sales/returns", icon: RotateCcw, color: "text-amber-600", description: "الإرجاعات" },
          { title: "التخفيضات والعروض", url: "/pharmacy/sales/discounts", icon: Gift, color: "text-pink-600", description: "العروض الخاصة" },
          { title: "نقاط الولاء", url: "/pharmacy/sales/loyalty", icon: Award, color: "text-yellow-600", description: "برنامج الولاء" }
        ],
      },
      {
        title: "العملاء",
        icon: Heart,
        url: "/pharmacy/customers",
        color: "bg-gradient-to-r from-purple-500 to-pink-500",
        description: "إدارة عملاء الصيدلية",
        submenu: [
          { title: "قاعدة بيانات العملاء", url: "/pharmacy/customers/database", icon: Users, color: "text-purple-600", description: "البيانات الشاملة" },
          { title: "التاريخ المرضي", url: "/pharmacy/customers/history", icon: FileText, color: "text-blue-600", description: "السجل الطبي" },
          { title: "حساسيات العملاء", url: "/pharmacy/customers/allergies", icon: AlertTriangle, color: "text-red-600", description: "قائمة الحساسيات" },
          { title: "التأمين الصحي", url: "/pharmacy/customers/insurance", icon: Shield, color: "text-indigo-600", description: "التغطية التأمينية" },
          { title: "حسابات العملاء", url: "/pharmacy/customers/accounts", icon: CreditCard, color: "text-teal-600", description: "الحسابات المدينة" }
        ],
      },
      {
        title: "المخزون",
        icon: Package,
        url: "/pharmacy/stock",
        color: "bg-gradient-to-r from-orange-500 to-amber-500",
        description: "إدارة مخزون الأدوية",
        submenu: [
          { title: "مستويات المخزون", url: "/pharmacy/stock/levels", icon: Activity, color: "text-orange-600", description: "الكميات المتوفرة" },
          { title: "تنبيهات المخزون المنخفض", url: "/pharmacy/stock/alerts", icon: Bell, color: "text-red-600", description: "التحذيرات" },
          { title: "الأدوية المنتهية", url: "/pharmacy/stock/expired", icon: Timer, color: "text-red-700", description: "الأدوية المنتهية الصلاحية" },
          { title: "أدوية قريبة من الانتهاء", url: "/pharmacy/stock/near-expiry", icon: Clock, color: "text-amber-600", description: "قبل الانتهاء" },
          { title: "تقييم المخزون", url: "/pharmacy/stock/valuation", icon: Calculator, color: "text-green-600", description: "القيمة المالية" },
          { title: "التحويلات بين الفروع", url: "/pharmacy/stock/transfer", icon: Truck, color: "text-blue-600", description: "التحويلات الداخلية" }
        ],
      },
      {
        title: "المشتريات",
        icon: ShoppingCart,
        url: "/pharmacy/purchase",
        color: "bg-gradient-to-r from-indigo-500 to-violet-500",
        description: "إدارة المشتريات",
        submenu: [
          { title: "فواتير الشراء", url: "/pharmacy/purchase/invoices", icon: ReceiptIcon, color: "text-indigo-600", description: "فواتير الشراء" },
          { title: "أوامر الشراء", url: "/pharmacy/purchase/orders", icon: FileCheck, color: "text-blue-600", description: "طلبات الشراء" },
          { title: "مرتجعات الشراء", url: "/pharmacy/purchase/returns", icon: RotateCcw, color: "text-orange-600", description: "مرتجعات الشراء" },
          { title: "أسعار الشراء", url: "/pharmacy/purchase/prices", icon: DollarSign, color: "text-green-600", description: "قوائم الأسعار" }
        ],
      },
      {
        title: "التقارير",
        icon: BarChart,
        url: "/pharmacy/reports",
        color: "bg-gradient-to-r from-teal-500 to-cyan-500",
        description: "تقارير الصيدلية",
        submenu: [
          { title: "تقارير المبيعات", url: "/pharmacy/reports/sales", icon: LineChart, color: "text-teal-600", description: "تحليل المبيعات" },
          { title: "تقارير الأرباح", url: "/pharmacy/reports/profit", icon: TrendingUp, color: "text-green-600", description: "الأرباح والخسائر" },
          { title: "تقارير الأدوية", url: "/pharmacy/reports/drugs", icon: Pill, color: "text-blue-600", description: "أداء الأدوية" },
          { title: "تقارير الانتهاء", url: "/pharmacy/reports/expiry", icon: Timer, color: "text-red-600", description: "التواريخ" },
          { title: "أكثر الأدوية مبيعاً", url: "/pharmacy/reports/top-selling", icon: Star, color: "text-yellow-600", description: "الأكثر مبيعاً" },
          { title: "تقارير المخزون", url: "/pharmacy/reports/inventory", icon: Package2, color: "text-purple-600", description: "تحليل المخزون" },
          { title: "التقارير المالية", url: "/pharmacy/reports/financial", icon: DollarSign, color: "text-indigo-600", description: "الأداء المالي" }
        ],
      },
      {
        title: "نقاط البيع",
        icon: Store,
        url: "/pharmacy/pos",
        color: "bg-gradient-to-r from-emerald-500 to-green-500",
        description: "نظام نقاط البيع",
        submenu: [
          { title: "لوحة التحكم", url: "/pharmacy/pos/dashboard", icon: Activity, color: "text-emerald-600", description: "النظرة العامة" },
          { title: "البيع السريع", url: "/pharmacy/pos/quick-sale", icon: Zap, color: "text-green-600", description: "البيع السريع" },
          { title: "إدارة الورديات", url: "/pharmacy/pos/shifts", icon: Clock, color: "text-blue-600", description: "الورديات" },
          { title: "الإيداع والصرف", url: "/pharmacy/pos/cash", icon: CreditCardIcon, color: "text-indigo-600", description: "الحسابات النقدية" }
        ],
      },
      {
        title: "الموظفين",
        icon: User,
        url: "/pharmacy/employees",
        color: "bg-gradient-to-r from-rose-500 to-pink-500",
        description: "إدارة موظفي الصيدلية",
        submenu: [
          { title: "إدارة الموظفين", url: "/pharmacy/employees/management", icon: Users, color: "text-rose-600", description: "الموظفين" },
          { title: "تراخيص الصيادلة", url: "/pharmacy/employees/licenses", icon: Shield, color: "text-indigo-600", description: "الشهادات والتراخيص" },
          { title: "فنيو الصيدلية", url: "/pharmacy/employees/technicians", icon: User, color: "text-blue-600", description: "الفنيين" },
          { title: "ساعات العمل", url: "/pharmacy/employees/hours", icon: Clock, color: "text-teal-600", description: "الجدولة" },
          { title: "تقارير الأداء", url: "/pharmacy/employees/performance", icon: BarChart3, color: "text-purple-600", description: "التقييمات" }
        ],
      }
    ],
  }
];

export function AppSidebar() {
  
  const { state } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const { canAccessPage, userPermissions, isLoadingPermissions, user } = useAuth();
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("ar");
  const collapsed = state === "collapsed";

  // الحصول على اسم المستخدم والوظيفة
  const userName = user?.name || user?.username || user?.email || "المستخدم";
  
  // التعامل مع role كـ object أو string
  let userRole = "مستخدم";
  if (user?.role) {
    if (typeof user.role === 'string') {
      userRole = user.role;
    } else if (typeof user.role === 'object' && user.role.roleName) {
      userRole = user.role.roleName;
    }
  } else if (user?.roleName) {
    userRole = user.roleName;
  }
  
  const userInitials = userName.split(' ').map((n: string) => n[0]).join('').substring(0, 2) || "أح";
  
  console.log('👤 AppSidebar - User data:', { 
    user, 
    userName, 
    userRole, 
    userInitials,
    userKeys: user ? Object.keys(user) : [],
    userRoleKeys: user?.role ? Object.keys(user.role) : []
  });

  // Handle button functions
  const handleNotifications = () => {
    // يمكن إضافة منطق فتح صفحة الإشعارات هنا
  };

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLanguageToggle = () => {
    const newLang = currentLanguage === "ar" ? "en" : "ar";
    setCurrentLanguage(newLang);
    document.documentElement.setAttribute('lang', newLang);
    document.documentElement.setAttribute('dir', newLang === "ar" ? 'rtl' : 'ltr');
  };

  const handleHelp = () => {
    window.open('https://help.raghwa.com', '_blank');
  };

  const handlePrivacyPolicy = () => {
    window.open('https://raghwa.com/privacy', '_blank');
  };

  const handleTermsPolicy = () => {
    window.open('https://raghwa.com/terms', '_blank');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleAccountSettings = () => {
    navigate('/settings/account');
  };

  const { logout } = useAuth();

  const handleLogout = () => {
    logout(); // استخدام دالة تسجيل الخروج من AuthContext
    navigate('/login');
  };

  const toggleMenu = (menuTitle: string) => {
    setOpenMenus(prev =>
      prev.includes(menuTitle)
        ? prev.filter(item => item !== menuTitle)
        : [...prev, menuTitle]
    );
  };

  const isActive = (path: string) => location.pathname === path;
  const isSubmenuActive = (submenu: SubMenuItem[]) =>
    submenu?.some(item => location.pathname === item.url);

  // دالة لتحديد الوحدة من URL
  const getModuleFromUrl = (url: string): string | null => {
    if (!url) return null;
    
    // تحديد الوحدة من URL
    if (url === '/dashboard') {
      return 'dashboard'; // الرئيسية تنتمي لوحدة dashboard
    }
    
    // الصيدلية
    if (url.includes('/pharmacy/drugs')) {
      return 'pharmacy-drugs';
    }
    if (url.includes('/pharmacy/sales')) {
      return 'pharmacy-sales';
    }
    if (url.includes('/pharmacy/customers')) {
      return 'pharmacy-customers';
    }
    if (url.includes('/pharmacy/stock')) {
      return 'pharmacy-stock';
    }
    if (url.includes('/pharmacy/purchase')) {
      return 'pharmacy-purchase';
    }
    if (url.includes('/pharmacy/reports')) {
      return 'pharmacy-reports';
    }
    if (url.includes('/pharmacy/pos')) {
      return 'pharmacy-pos';
    }
    if (url.includes('/pharmacy/employees')) {
      return 'pharmacy-employees';
    }
    
    // إدارة النظام - يجب أن يكون آخراً لتجنب تضارب مع الوحدات الأخرى
    if (url.includes('/settings')) {
      return 'system-administration';
    }
    
    return null;
  };

  // دالة لتحديد الصفحة من URL
  const getPageFromUrl = (url: string): string | null => {
    if (!url) return null;
    
    // تحديد الصفحة من URL
    if (url === '/dashboard') {
      return 'main-dashboard';
    }
    
    // الصيدلية - إدارة الأدوية
    if (url.includes('/pharmacy/drugs/management')) return 'drugs-management';
    if (url.includes('/pharmacy/drugs/classification')) return 'drug-classification';
    if (url.includes('/pharmacy/drugs/ingredients')) return 'drug-ingredients';
    if (url.includes('/pharmacy/drugs/manufacturers')) return 'manufacturers-management';
    if (url.includes('/pharmacy/drugs/alternatives')) return 'drug-alternatives';
    if (url.includes('/pharmacy/drugs/interactions')) return 'drug-interactions';
    if (url.includes('/pharmacy/drugs/expiry')) return 'expiry-dates-management';
    if (url.includes('/pharmacy/drugs/barcode')) return 'barcode-scanning';
    
    // الصيدلية - المبيعات
    if (url.includes('/pharmacy/sales/invoices')) return 'sales-invoices';
    if (url.includes('/pharmacy/sales/prescriptions')) return 'prescription-management';
    if (url.includes('/pharmacy/sales/without-prescription')) return 'without-prescription-sales';
    if (url.includes('/pharmacy/sales/returns')) return 'sales-returns';
    if (url.includes('/pharmacy/sales/discounts')) return 'sales-discounts';
    if (url.includes('/pharmacy/sales/loyalty')) return 'loyalty-points';
    
    // الصيدلية - العملاء
    if (url.includes('/pharmacy/customers/database')) return 'customers-database';
    if (url.includes('/pharmacy/customers/history')) return 'customer-medical-history';
    if (url.includes('/pharmacy/customers/allergies')) return 'customer-allergies';
    if (url.includes('/pharmacy/customers/insurance')) return 'health-insurance';
    if (url.includes('/pharmacy/customers/accounts')) return 'customer-accounts';
    
    // الصيدلية - المخزون
    if (url.includes('/pharmacy/stock/levels')) return 'stock-levels';
    if (url.includes('/pharmacy/stock/alerts')) return 'low-stock-alerts';
    if (url.includes('/pharmacy/stock/expired')) return 'expired-drugs';
    if (url.includes('/pharmacy/stock/near-expiry')) return 'near-expiry';
    if (url.includes('/pharmacy/stock/valuation')) return 'stock-valuation';
    if (url.includes('/pharmacy/stock/transfer')) return 'stock-transfer';
    
    // الصيدلية - المشتريات
    if (url.includes('/pharmacy/purchase/invoices')) return 'purchase-invoices';
    if (url.includes('/pharmacy/purchase/orders')) return 'supplier-orders';
    if (url.includes('/pharmacy/purchase/returns')) return 'purchase-returns';
    if (url.includes('/pharmacy/purchase/prices')) return 'price-list';
    
    // الصيدلية - التقارير
    if (url.includes('/pharmacy/reports/sales')) return 'sales-reports';
    if (url.includes('/pharmacy/reports/profit')) return 'profit-reports';
    if (url.includes('/pharmacy/reports/drugs')) return 'drugs-reports';
    if (url.includes('/pharmacy/reports/expiry')) return 'expiry-reports';
    if (url.includes('/pharmacy/reports/top-selling')) return 'top-selling-drugs';
    if (url.includes('/pharmacy/reports/inventory')) return 'inventory-reports';
    if (url.includes('/pharmacy/reports/financial')) return 'financial-reports';
    
    // الصيدلية - نقاط البيع
    if (url.includes('/pharmacy/pos/dashboard')) return 'pos-dashboard';
    if (url.includes('/pharmacy/pos/quick-sale')) return 'quick-sale';
    if (url.includes('/pharmacy/pos/shifts')) return 'shift-management';
    if (url.includes('/pharmacy/pos/cash')) return 'cash-register';
    
    // الصيدلية - الموظفين
    if (url.includes('/pharmacy/employees/management')) return 'employees-management';
    if (url.includes('/pharmacy/employees/licenses')) return 'pharmacist-licenses';
    if (url.includes('/pharmacy/employees/technicians')) return 'pharmacy-technician';
    if (url.includes('/pharmacy/employees/hours')) return 'working-hours';
    if (url.includes('/pharmacy/employees/performance')) return 'performance-reports';
    
    // إدارة النظام - تطابق قاعدة البيانات
    if (url.includes('/company')) {
      return 'company-settings';
    }
    if (url.includes('/branches')) {
      return 'branch-management';
    }
    if (url.includes('/warehouses')) {
      return 'warehouse-management';
    }
    if (url.includes('/users')) {
      return 'user-management';
    }
    if (url.includes('/roles')) {
      return 'roles-permissions';
    }
    if (url.includes('/themes')) {
      return 'theme-settings';
    }
    if (url.includes('/system')) {
      return 'system-settings';
    }
    if (url.includes('/devices')) {
      return 'device-settings';
    }
    if (url.includes('/advanced')) {
      return 'advanced-settings';
    }
    
    return null;
  };

  // تصفية القوائم بناءً على صلاحيات المستخدم
  const filteredMenuSections = useMemo(() => {
    
    // إذا كان لا تزال الصلاحيات في التحميل، لا نعرض أي شيء
    if (isLoadingPermissions) {
      return [];
    }

    // إذا لم يكن لديه صلاحيات، لا نعرض أي شيء
    if (!userPermissions || Object.keys(userPermissions).length === 0) {
      return [];
    }

    
    return menuSections.map(section => ({
      ...section,
      items: section.items.map(item => {
        if (item.submenu) {
          // تصفية القوائم الفرعية
          const filteredSubmenu = item.submenu.filter(subItem => {
            // تحديد الوحدة والصفحة من URL
            const moduleName = getModuleFromUrl(subItem.url);
            const pageName = getPageFromUrl(subItem.url);
            
           
            
            if (!moduleName || !pageName) {
              return false; // إذا لم نتمكن من تحديد الوحدة، لا نعرض العنصر
            }
            
            const hasAccess = canAccessPage(moduleName, pageName);
            
            // تحقق إضافي من الصلاحيات
            const hasModulePermission = userPermissions[moduleName];
            const hasPagePermission = hasModulePermission && hasModulePermission.pages && hasModulePermission.pages[pageName];
            
              
            // نعرض فقط الصفحات التي لدى المستخدم صلاحيات لها
            return hasAccess && hasPagePermission;
          });

          // إرجاع العنصر مع القوائم الفرعية المصفاة فقط إذا كان لديه قوائم فرعية
          if (filteredSubmenu.length === 0) {
            return null; // لا نعرض العنصر إذا لم يكن لديه قوائم فرعية
          }

          return {
            ...item,
            submenu: filteredSubmenu
          };
        } else {
          // للعناصر الرئيسية، نتحقق من الصلاحيات
          const moduleName = getModuleFromUrl(item.url || '');
          const pageName = getPageFromUrl(item.url || '');
          
          console.log('🔍 فحص العنصر الرئيسي:', {
            url: item.url,
            moduleName,
            pageName,
            hasModule: !!moduleName,
            hasPage: !!pageName
          });
          
          if (!moduleName || !pageName) {
            return false; // إذا لم نتمكن من تحديد الوحدة، لا نعرض العنصر
          }
          
          const hasAccess = canAccessPage(moduleName, pageName);
          
          console.log('🔍 فحص صلاحيات العنصر الرئيسي:', {
            moduleName,
            pageName,
            canAccessPage: hasAccess
          });
          
          return hasAccess ? item : null;
        }
      }).filter((item): item is MenuItem => item !== null && item !== false) // إزالة العناصر null و false
    })).filter(section => section.items.length > 0); // إزالة الأقسام الفارغة
  }, [userPermissions, isLoadingPermissions, canAccessPage, getModuleFromUrl, getPageFromUrl]);

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case "جديد": return "bg-gradient-to-r from-teal-500 to-emerald-500 text-white";
      case "متميز": return "bg-gradient-to-r from-cyan-500 to-blue-500 text-white";
      case "عاجل": return "bg-gradient-to-r from-red-500 to-rose-500 text-white";
      case "متقدم": return "bg-gradient-to-r from-cyan-600 to-teal-600 text-white";
      case "تحليل": return "bg-gradient-to-r from-blue-400 to-cyan-400 text-white";
      case "إضافة": return "bg-gradient-to-r from-teal-400 to-green-400 text-white";
      default: return "bg-gradient-to-r from-cyan-500 to-teal-500 text-white";
    }
  };

  return (
    <Sidebar className="border-l border-cyan-200 bg-gradient-to-b from-white to-cyan-50/50 backdrop-blur-sm order-2 shadow-2xl" side="right">
      <SidebarHeader className="p-6 border-b-2 border-cyan-300 bg-gradient-to-br from-cyan-500 via-cyan-400 to-teal-400 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 rounded-xl blur-md"></div>
            <img 
              src="/logos.jpg" 
              alt="نظام الإدارة" 
              className="relative w-14 h-14 rounded-xl shadow-2xl ring-4 ring-white/50 hover:ring-white/80 transition-all duration-200 hover:scale-105"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-lg">
              <span className="text-lg">⚙️</span>
            </div>
          </div>
          {!collapsed && (
            <div className="text-right">
              <h3 className="font-bold text-2xl text-white drop-shadow-lg">
                نظام الإدارة
              </h3>
              <p className="text-sm text-white/90 font-medium drop-shadow"> نظام الإدارة </p>
              <div className="flex items-center gap-1 mt-2 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full w-fit">
                <Stars className="w-3 h-3 text-yellow-300" />
                <span className="text-xs text-white font-semibold">احترافي ومتقدم</span>
              </div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="custom-scrollbar overflow-y-auto bg-white max-h-[calc(100vh-120px)]">
        {isLoadingPermissions ? (
          // رسالة التحميل
          <div className="flex items-center justify-center h-32 text-gray-600">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-400 mx-auto mb-2"></div>
              <p className="text-sm">جاري تحميل الصلاحيات...</p>
            </div>
          </div>
        ) : filteredMenuSections.length === 0 ? (
          // رسالة عدم وجود صلاحيات
          <div className="flex items-center justify-center h-32 text-gray-600">
            <div className="text-center">
              <Shield className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-sm font-medium mb-1">لا توجد صلاحيات</p>
              <p className="text-xs text-gray-500">يرجى التواصل مع المدير لإعطائك الصلاحيات المناسبة</p>
            </div>
          </div>
        ) : (
          // عرض القوائم المصرح بها
          filteredMenuSections.map((section, sectionIndex) => (
          <SidebarGroup key={section.title} className="px-2 py-0.5">
            {!collapsed && section.title && (
              <SidebarGroupLabel className="text-gray-600 font-bold text-xs uppercase tracking-wider mb-0.5 px-1">
                {section.title}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent className="space-y-0.5">
              <SidebarMenu>
                {section.items.map((item, itemIndex) => (
                  <SidebarMenuItem key={item.title}>
                    {item.submenu ? (
                      <Collapsible
                        open={openMenus.includes(item.title)}
                        onOpenChange={() => toggleMenu(item.title)}
                      >
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            className={`group w-full justify-between p-3 rounded-xl transition-all duration-200 hover:shadow-md ${
                              isSubmenuActive(item.submenu)
                                ? "bg-gray-100 text-gray-900 font-semibold shadow-lg border border-gray-300"
                                : "hover:bg-gray-50 text-gray-700 hover:text-gray-900"
                            }`}
                            onMouseEnter={() => setHoveredItem(item.title)}
                            onMouseLeave={() => setHoveredItem(null)}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${item.color || "bg-gradient-to-r from-gray-500 to-gray-600"} shadow-lg`}>
                                <item.icon className="w-4 h-4 text-white" />
                              </div>
                              {!collapsed && (
                                <div className="flex-1 text-right">
                                  <span className="font-medium">{item.title}</span>
                                </div>
                              )}
                            </div>
                            {!collapsed && (
                              <ChevronDown
                                className={`w-4 h-4 transition-all duration-200 ${
                                  openMenus.includes(item.title) ? "rotate-180 text-gray-900" : "text-gray-600"
                                }`}
                              />
                            )}
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="mt-2">
                          <SidebarMenuSub className="space-y-1 pr-4">
                            {item.submenu.map((subItem, subIndex) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  className={`p-3 rounded-lg transition-all duration-200 ${
                                    isActive(subItem.url)
                                      ? "bg-gray-100 text-gray-900 font-semibold shadow-lg border border-gray-300"
                                      : "hover:bg-gray-50 text-gray-700 hover:text-gray-900"
                                  }`}
                                  onMouseEnter={() => setHoveredItem(subItem.title)}
                                  onMouseLeave={() => setHoveredItem(null)}
                                >
                                  <NavLink to={subItem.url} className="flex items-center gap-3 w-full">
                                     <div className="relative">
                                        <subItem.icon className={`w-4 h-4 text-gray-600 transition-colors duration-200`} />
                                        {isActive(subItem.url) && (
                                          <div className="absolute -inset-1 bg-gray-200 rounded-full"></div>
                                        )}
                                     </div>
                                     <div className="flex-1 text-right">
                                       <span className="text-sm font-medium text-gray-900">{subItem.title}</span>
                                     </div>
                                    {isActive(subItem.url) && (
                                      <CheckCircle className="w-3 h-3 text-green-500" />
                                    )}
                                  </NavLink>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      <SidebarMenuButton
                        asChild
                        className={`p-3 rounded-xl transition-all duration-200 hover:shadow-md ${
                          isActive(item.url || '')
                            ? "bg-gradient-to-l from-cyan-100 to-teal-100 text-cyan-900 font-semibold shadow-lg border border-cyan-300"
                            : "hover:bg-cyan-50 text-gray-700 hover:text-cyan-900"
                        }`}
                        onMouseEnter={() => setHoveredItem(item.title)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <NavLink to={item.url || '/'} className="flex items-center gap-3 w-full">
                          <div className={`p-2 rounded-lg ${item.color || "bg-gradient-to-r from-cyan-500 to-teal-500"} shadow-lg`}>
                            <item.icon className="w-4 h-4 text-white" />
                          </div>
                          {!collapsed && (
                            <div className="flex-1 text-right">
                              <span className="font-medium">{item.title}</span>
                            </div>
                          )}
                          {isActive(item.url || '') && (
                            <CheckCircle className="w-4 h-4 text-teal-600" />
                          )}
                        </NavLink>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )))}
      </SidebarContent>

      {/* Footer Section */}
      <SidebarFooter className="p-4 border-t border-cyan-200 bg-gradient-to-r from-cyan-50 to-teal-50">
        <div className="space-y-3">
          {/* User Profile Section */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className={`w-full justify-start gap-3 p-3 rounded-xl hover:bg-cyan-100 text-gray-900 transition-all duration-200 hover:scale-[1.02] ${
                  collapsed ? "px-2" : "px-3"
                }`}
              >
                <Avatar className="w-8 h-8 ring-2 ring-cyan-300">
                  <AvatarImage src="/api/placeholder/32/32" alt="المستخدم" />
                  <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-bold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <div className="flex-1 text-right">
                    <p className="text-sm font-medium text-gray-900">{userName}</p>
                    <p className="text-xs text-gray-600">{userRole}</p>
                  </div>
                )}
                {!collapsed && <ChevronDown className="w-4 h-4 text-gray-600" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-56 bg-white backdrop-blur-sm border border-gray-200 shadow-xl"
            >
              <DropdownMenuItem onClick={handleProfile} className="gap-3 text-gray-900 hover:bg-gray-50 focus:bg-gray-50 cursor-pointer">
                <User className="w-5 h-5 stroke-2" />
                <span className="font-medium">الملف الشخصي</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleAccountSettings} className="gap-3 text-gray-900 hover:bg-gray-50 focus:bg-gray-50 cursor-pointer">
                <Settings className="w-5 h-5 stroke-2" />
                <span className="font-medium">إعدادات الحساب</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-200" />
              <DropdownMenuItem onClick={handleLogout} className="gap-3 text-red-600 hover:bg-red-50 focus:bg-red-50 cursor-pointer">
                <LogOut className="w-5 h-5 stroke-2" />
                <span className="font-medium">تسجيل الخروج</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Quick Actions Row */}
          {!collapsed && (
            <div className="flex items-center justify-between gap-2">
              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotifications}
                className="relative p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="الإشعارات"
              >
                <Bell className="w-5 h-5 stroke-2" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white/20"></span>
              </Button>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleThemeToggle}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل السمة"
              >
                {isDarkMode ? <Sun className="w-5 h-5 stroke-2" /> : <Moon className="w-5 h-5 stroke-2" />}
              </Button>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLanguageToggle}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل اللغة"
              >
                <Languages className="w-5 h-5 stroke-2" />
              </Button>

              {/* Help */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleHelp}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="المساعدة"
              >
                <HelpCircle className="w-5 h-5 stroke-2" />
              </Button>
            </div>
          )}

          {/* Collapsed Mode Icons */}
          {collapsed && (
            <div className="flex flex-col gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNotifications}
                className="relative p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="الإشعارات"
              >
                <Bell className="w-5 h-5 stroke-2" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white/20"></span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleThemeToggle}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل السمة"
              >
                {isDarkMode ? <Sun className="w-5 h-5 stroke-2" /> : <Moon className="w-5 h-5 stroke-2" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLanguageToggle}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="تبديل اللغة"
              >
                <Languages className="w-5 h-5 stroke-2" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleHelp}
                className="p-2.5 rounded-xl hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-all duration-200 hover:scale-105 hover:shadow-lg"
                title="المساعدة"
              >
                <HelpCircle className="w-5 h-5 stroke-2" />
              </Button>
            </div>
          )}

          {/* Quick Links */}
          {!collapsed && (
            <>
              <Separator className="bg-gray-200" />
              <div className="flex items-center justify-between text-xs">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrivacyPolicy}
                  className="text-gray-500 hover:text-gray-700 p-2 h-auto font-normal hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <Link className="w-4 h-4 stroke-2 mr-1" />
                  الخصوصية
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleTermsPolicy}
                  className="text-gray-500 hover:text-gray-700 p-2 h-auto font-normal hover:bg-gray-50 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4 stroke-2 mr-1" />
                  السياسة
                </Button>
              </div>
            </>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
