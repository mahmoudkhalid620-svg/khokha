// بيانات الوحدات والصفحات المستخدمة في الواجهة
const modulesAndPagesData = [
  {
    moduleName: "dashboard",
    moduleTitle: "لوحة التحكم",
    pages: [
      {
        pageName: "main-dashboard",
        pageTitle: "الرئيسية",
        permissions: {
          canView: true,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "system-administration",
    moduleTitle: "إدارة النظام",
    pages: [
      {
        pageName: "company-settings",
        pageTitle: "بيانات الشركة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "branch-management",
        pageTitle: "الفروع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "warehouse-management",
        pageTitle: "المستودعات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "user-management",
        pageTitle: "المستخدمون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "roles-permissions",
        pageTitle: "الأدوار والصلاحيات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "theme-settings",
        pageTitle: "إعدادات الثيمات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "system-settings",
        pageTitle: "إعدادات النظام العامة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "device-settings",
        pageTitle: "إعدادات الأجهزة الخارجية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "advanced-settings",
        pageTitle: "إعدادات متقدمة والأمان",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-drugs",
    moduleTitle: "إدارة الأدوية والصيدلية",
    pages: [
      {
        pageName: "drugs-management",
        pageTitle: "قاعدة بيانات الأدوية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "drug-classification",
        pageTitle: "تصنيف الأدوية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "drug-ingredients",
        pageTitle: "المكونات الفعالة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "manufacturers-management",
        pageTitle: "شركات الأدوية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "drug-alternatives",
        pageTitle: "الأدوية البديلة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "drug-interactions",
        pageTitle: "التفاعلات الدوائية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "expiry-dates-management",
        pageTitle: "إدارة تاريخ الصلاحية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "barcode-scanning",
        pageTitle: "مسح الباركود",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-sales",
    moduleTitle: "المبيعات والفواتير الطبية",
    pages: [
      {
        pageName: "sales-invoices",
        pageTitle: "فواتير المبيعات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "prescription-management",
        pageTitle: "إدارة الوصفات الطبية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "without-prescription-sales",
        pageTitle: "المبيعات بدون وصفة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "sales-returns",
        pageTitle: "مرتجعات المبيعات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "sales-discounts",
        pageTitle: "التخفيضات والعروض",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "loyalty-points",
        pageTitle: "نظام نقاط الولاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-customers",
    moduleTitle: "إدارة عملاء الصيدلية",
    pages: [
      {
        pageName: "customers-database",
        pageTitle: "قاعدة بيانات العملاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "customer-medical-history",
        pageTitle: "التاريخ المرضي",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "customer-allergies",
        pageTitle: "حساسيات العملاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "health-insurance",
        pageTitle: "التأمين الصحي",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "customer-accounts",
        pageTitle: "حسابات العملاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-stock",
    moduleTitle: "مخزون الصيدلية",
    pages: [
      {
        pageName: "stock-levels",
        pageTitle: "مستويات المخزون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "low-stock-alerts",
        pageTitle: "تنبيهات المخزون المنخفض",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "expired-drugs",
        pageTitle: "الأدوية المنتهية الصلاحية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "near-expiry",
        pageTitle: "أدوية قريبة من الانتهاء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "stock-valuation",
        pageTitle: "تقييم المخزون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "stock-transfer",
        pageTitle: "التحويلات بين الفروع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-purchase",
    moduleTitle: "مشتريات الصيدلية",
    pages: [
      {
        pageName: "purchase-invoices",
        pageTitle: "فواتير الشراء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "supplier-orders",
        pageTitle: "أوامر الشراء من الموردين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "purchase-returns",
        pageTitle: "مرتجعات الشراء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "price-list",
        pageTitle: "أسعار الشراء",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-reports",
    moduleTitle: "تقارير الصيدلية",
    pages: [
      {
        pageName: "sales-reports",
        pageTitle: "تقارير المبيعات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "profit-reports",
        pageTitle: "تقارير الأرباح",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "drugs-reports",
        pageTitle: "تقارير الأدوية المبيعة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "expiry-reports",
        pageTitle: "تقارير الأدوية المنتهية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "top-selling-drugs",
        pageTitle: "أكثر الأدوية مبيعاً",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "inventory-reports",
        pageTitle: "تقارير المخزون",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "financial-reports",
        pageTitle: "التقارير المالية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-pos",
    moduleTitle: "نقاط البيع - الصيدلية",
    pages: [
      {
        pageName: "pos-dashboard",
        pageTitle: "لوحة تحكم نقاط البيع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "quick-sale",
        pageTitle: "البيع السريع",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "shift-management",
        pageTitle: "إدارة الورديات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "cash-register",
        pageTitle: "الإيداع والصرف",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  },
  {
    moduleName: "pharmacy-employees",
    moduleTitle: "إدارة موظفي الصيدلية",
    pages: [
      {
        pageName: "employees-management",
        pageTitle: "إدارة الموظفين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "pharmacist-licenses",
        pageTitle: "تراخيص الصيادلة",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "pharmacy-technician",
        pageTitle: "فنيو الصيدلية",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "working-hours",
        pageTitle: "ساعات العمل والورديات",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      },
      {
        pageName: "performance-reports",
        pageTitle: "تقارير أداء الموظفين",
        permissions: {
          canView: false,
          canCreate: false,
          canUpdate: false,
          canDelete: false,
          canExport: false,
          canImport: false
        }
      }
    ]
  }
];

module.exports = modulesAndPagesData;
