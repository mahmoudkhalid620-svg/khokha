import React, { memo } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { SidebarProvider } from "@/components/ui/sidebar";
import ErrorBoundary from "@/components/ErrorBoundary";
import { BackendStatusNotification } from "@/components/BackendStatusNotification";

// Layout and Pages
import { AppSidebar } from "@/components/AppSidebar";
import { Header } from "@/components/Header";
import SupportChatbot from "@/components/SupportChatbot";
import Login from "./pages/Login.jsx";
import ProtectedRoute from "@/components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import UserProfile from "./pages/UserProfile";
import UserSettings from "./pages/UserSettings";
import CompanySettings from "./pages/Settings/CompanySettings";
import BranchSettings from "./pages/Settings/BranchSettings";
import UsersSettings from "./pages/Settings/UsersSettings";
import ThemeSettings from "./pages/Settings/ThemeSettings";
import SystemSettings from "./pages/Settings/SystemSettings";
import ExternalDevicesSettings from "./pages/Settings/ExternalDevicesSettings";
import AdvancedSettings from "./pages/Settings/AdvancedSettings";
import RolesPermissions from "./pages/Settings/RolesPermissions";
import NotFound from "./pages/NotFound";

// Pharmacy - Drugs
import DrugsManagement from "./pages/Pharmacy/Drugs/DrugsManagement";
import DrugClassification from "./pages/Pharmacy/Drugs/DrugClassification";
import DrugIngredients from "./pages/Pharmacy/Drugs/DrugIngredients";
import ManufacturersManagement from "./pages/Pharmacy/Drugs/ManufacturersManagement";
import DrugAlternatives from "./pages/Pharmacy/Drugs/DrugAlternatives";
import DrugInteractions from "./pages/Pharmacy/Drugs/DrugInteractions";
import ExpiryDatesManagement from "./pages/Pharmacy/Drugs/ExpiryDatesManagement";
import BarcodeScanning from "./pages/Pharmacy/Drugs/BarcodeScanning";

// Pharmacy - Sales
import SalesInvoices from "./pages/Pharmacy/Sales/SalesInvoices";
import PrescriptionManagement from "./pages/Pharmacy/Sales/PrescriptionManagement";
import WithoutPrescriptionSales from "./pages/Pharmacy/Sales/WithoutPrescriptionSales";
import SalesReturns from "./pages/Pharmacy/Sales/SalesReturns";
import SalesDiscounts from "./pages/Pharmacy/Sales/SalesDiscounts";
import LoyaltyPoints from "./pages/Pharmacy/Sales/LoyaltyPoints";

// Pharmacy - Customers
import CustomersDatabase from "./pages/Pharmacy/Customers/CustomersDatabase";
import CustomerMedicalHistory from "./pages/Pharmacy/Customers/CustomerMedicalHistory";
import CustomerAllergies from "./pages/Pharmacy/Customers/CustomerAllergies";
import HealthInsurance from "./pages/Pharmacy/Customers/HealthInsurance";
import CustomerAccounts from "./pages/Pharmacy/Customers/CustomerAccounts";

// Pharmacy - Stock
import StockLevels from "./pages/Pharmacy/Stock/StockLevels";
import LowStockAlerts from "./pages/Pharmacy/Stock/LowStockAlerts";
import ExpiredDrugs from "./pages/Pharmacy/Stock/ExpiredDrugs";
import NearExpiry from "./pages/Pharmacy/Stock/NearExpiry";
import StockValuation from "./pages/Pharmacy/Stock/StockValuation";
import StockTransfer from "./pages/Pharmacy/Stock/StockTransfer";

// Pharmacy - Purchase
import PurchaseInvoices from "./pages/Pharmacy/Purchase/PurchaseInvoices";
import SupplierOrders from "./pages/Pharmacy/Purchase/SupplierOrders";
import PurchaseReturns from "./pages/Pharmacy/Purchase/PurchaseReturns";
import PriceList from "./pages/Pharmacy/Purchase/PriceList";

// Pharmacy - Reports
import SalesReports from "./pages/Pharmacy/Reports/SalesReports";
import ProfitReports from "./pages/Pharmacy/Reports/ProfitReports";
import DrugsReports from "./pages/Pharmacy/Reports/DrugsReports";
import ExpiryReports from "./pages/Pharmacy/Reports/ExpiryReports";
import TopSellingDrugs from "./pages/Pharmacy/Reports/TopSellingDrugs";
import InventoryReports from "./pages/Pharmacy/Reports/InventoryReports";
import FinancialReports from "./pages/Pharmacy/Reports/FinancialReports";

// Pharmacy - POS
import POSDashboard from "./pages/Pharmacy/POS/POSDashboard";
import QuickSale from "./pages/Pharmacy/POS/QuickSale";
import ShiftManagement from "./pages/Pharmacy/POS/ShiftManagement";
import CashRegister from "./pages/Pharmacy/POS/CashRegister";

// Pharmacy - Employees
import EmployeesManagement from "./pages/Pharmacy/Employees/EmployeesManagement";
import PharmacistLicenses from "./pages/Pharmacy/Employees/PharmacistLicenses";
import PharmacyTechnician from "./pages/Pharmacy/Employees/PharmacyTechnician";
import WorkingHours from "./pages/Pharmacy/Employees/WorkingHours";
import PerformanceReports from "./pages/Pharmacy/Employees/PerformanceReports";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <SidebarProvider>
    <div className="min-h-screen flex w-full bg-background" dir="rtl">
      <div className="flex-1 flex flex-col min-w-0 order-1">
        <Header />
        <main className="flex-1 p-6 overflow-auto custom-scrollbar">
          {children}
        </main>
      </div>
      <AppSidebar />
    </div>
  </SidebarProvider>
);

const MemoizedToaster = memo(Toaster);
const MemoizedSonner = memo(Sonner);

const App = () => {
  const [showBackendNotification, setShowBackendNotification] = React.useState(true);
  const [showSonner, setShowSonner] = React.useState(false);
  
  React.useEffect(() => {
    // Delay Sonner rendering to avoid potential state conflicts
    const timer = setTimeout(() => setShowSonner(true), 100);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <ErrorBoundary>
      {showSonner && <MemoizedSonner />}
      <BackendStatusNotification 
        isVisible={showBackendNotification}
        onDismiss={() => setShowBackendNotification(false)}
      />
      <BrowserRouter>
        <SupportChatbot />
        <Routes>
          <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<ProtectedRoute><Layout><UserProfile /></Layout></ProtectedRoute>} />
          <Route path="/user-settings" element={<ProtectedRoute><Layout><UserSettings /></Layout></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
          
          {/* Settings Routes */}
          <Route path="/settings/company" element={
            <ProtectedRoute>
              <Layout>
                <CompanySettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/branches" element={
            <ProtectedRoute>
              <Layout>
                <BranchSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/users" element={
            <ProtectedRoute>
              <Layout>
                <UsersSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/roles" element={
            <ProtectedRoute>
              <Layout>
                <RolesPermissions />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/themes" element={
            <ProtectedRoute>
              <Layout>
                <ThemeSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/system" element={
            <ProtectedRoute>
              <Layout>
                <SystemSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/devices" element={
            <ProtectedRoute>
              <Layout>
                <ExternalDevicesSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/advanced" element={
            <ProtectedRoute>
              <Layout>
                <AdvancedSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/security" element={
            <ProtectedRoute>
              <Layout>
                <AdvancedSettings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/settings/account" element={
            <ProtectedRoute>
              <Layout>
                <UserSettings />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* Pharmacy - Drugs Routes */}
          <Route path="/pharmacy/drugs/management" element={<ProtectedRoute><Layout><DrugsManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/classification" element={<ProtectedRoute><Layout><DrugClassification /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/ingredients" element={<ProtectedRoute><Layout><DrugIngredients /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/manufacturers" element={<ProtectedRoute><Layout><ManufacturersManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/alternatives" element={<ProtectedRoute><Layout><DrugAlternatives /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/interactions" element={<ProtectedRoute><Layout><DrugInteractions /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/expiry" element={<ProtectedRoute><Layout><ExpiryDatesManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/drugs/barcode" element={<ProtectedRoute><Layout><BarcodeScanning /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Sales Routes */}
          <Route path="/pharmacy/sales/invoices" element={<ProtectedRoute><Layout><SalesInvoices /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/sales/prescriptions" element={<ProtectedRoute><Layout><PrescriptionManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/sales/without-prescription" element={<ProtectedRoute><Layout><WithoutPrescriptionSales /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/sales/returns" element={<ProtectedRoute><Layout><SalesReturns /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/sales/discounts" element={<ProtectedRoute><Layout><SalesDiscounts /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/sales/loyalty" element={<ProtectedRoute><Layout><LoyaltyPoints /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Customers Routes */}
          <Route path="/pharmacy/customers/database" element={<ProtectedRoute><Layout><CustomersDatabase /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/customers/history" element={<ProtectedRoute><Layout><CustomerMedicalHistory /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/customers/allergies" element={<ProtectedRoute><Layout><CustomerAllergies /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/customers/insurance" element={<ProtectedRoute><Layout><HealthInsurance /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/customers/accounts" element={<ProtectedRoute><Layout><CustomerAccounts /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Stock Routes */}
          <Route path="/pharmacy/stock/levels" element={<ProtectedRoute><Layout><StockLevels /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/stock/alerts" element={<ProtectedRoute><Layout><LowStockAlerts /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/stock/expired" element={<ProtectedRoute><Layout><ExpiredDrugs /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/stock/near-expiry" element={<ProtectedRoute><Layout><NearExpiry /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/stock/valuation" element={<ProtectedRoute><Layout><StockValuation /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/stock/transfer" element={<ProtectedRoute><Layout><StockTransfer /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Purchase Routes */}
          <Route path="/pharmacy/purchase/invoices" element={<ProtectedRoute><Layout><PurchaseInvoices /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/purchase/orders" element={<ProtectedRoute><Layout><SupplierOrders /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/purchase/returns" element={<ProtectedRoute><Layout><PurchaseReturns /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/purchase/prices" element={<ProtectedRoute><Layout><PriceList /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Reports Routes */}
          <Route path="/pharmacy/reports/sales" element={<ProtectedRoute><Layout><SalesReports /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/profit" element={<ProtectedRoute><Layout><ProfitReports /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/drugs" element={<ProtectedRoute><Layout><DrugsReports /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/expiry" element={<ProtectedRoute><Layout><ExpiryReports /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/top-selling" element={<ProtectedRoute><Layout><TopSellingDrugs /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/inventory" element={<ProtectedRoute><Layout><InventoryReports /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/reports/financial" element={<ProtectedRoute><Layout><FinancialReports /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - POS Routes */}
          <Route path="/pharmacy/pos/dashboard" element={<ProtectedRoute><Layout><POSDashboard /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/pos/quick-sale" element={<ProtectedRoute><Layout><QuickSale /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/pos/shifts" element={<ProtectedRoute><Layout><ShiftManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/pos/cash" element={<ProtectedRoute><Layout><CashRegister /></Layout></ProtectedRoute>} />
          
          {/* Pharmacy - Employees Routes */}
          <Route path="/pharmacy/employees/management" element={<ProtectedRoute><Layout><EmployeesManagement /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/employees/licenses" element={<ProtectedRoute><Layout><PharmacistLicenses /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/employees/technicians" element={<ProtectedRoute><Layout><PharmacyTechnician /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/employees/hours" element={<ProtectedRoute><Layout><WorkingHours /></Layout></ProtectedRoute>} />
          <Route path="/pharmacy/employees/performance" element={<ProtectedRoute><Layout><PerformanceReports /></Layout></ProtectedRoute>} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;