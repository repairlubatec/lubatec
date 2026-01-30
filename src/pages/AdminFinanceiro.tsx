import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { useApps, useCategories, useTransactions } from '@/hooks/useFinancialData';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, RefreshCw } from 'lucide-react';
import FinancialSummary from '@/components/admin/FinancialSummary';
import FinancialCharts from '@/components/admin/FinancialCharts';
import TransactionForm from '@/components/admin/TransactionForm';
import TransactionsTable from '@/components/admin/TransactionsTable';
import CategoryManager from '@/components/admin/CategoryManager';
import lubatecLogo from '@/assets/lubatec-logo.png';

const AdminFinanceiro = () => {
  const navigate = useNavigate();
  const { adminEmail, isAdminAuthenticated, logout, isLoading: authLoading } = useAdminAuth();
  
  const { data: apps = [], isLoading: appsLoading, refetch: refetchApps } = useApps();
  const { data: categories = [], isLoading: categoriesLoading, refetch: refetchCategories } = useCategories();
  const { data: transactions = [], isLoading: transactionsLoading, refetch: refetchTransactions } = useTransactions();

  useEffect(() => {
    if (!authLoading && !isAdminAuthenticated) {
      navigate('/admin');
    }
  }, [authLoading, isAdminAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleRefresh = () => {
    refetchApps();
    refetchCategories();
    refetchTransactions();
  };

  const isLoading = authLoading || appsLoading || categoriesLoading || transactionsLoading;

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 via-background to-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={lubatecLogo} alt="Lubatec" className="h-10 object-contain" />
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg flex items-center gap-2">
                <LayoutDashboard className="h-5 w-5 text-primary" />
                Painel Financeiro
              </h1>
              <p className="text-xs text-muted-foreground">{adminEmail}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="ghost" onClick={handleLogout} className="gap-2 text-destructive">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <div className="flex gap-2">
            <CategoryManager categories={categories} />
            <TransactionForm apps={apps} categories={categories} />
          </div>
        </div>

        {/* Summary Cards */}
        <FinancialSummary transactions={transactions} />

        {/* Charts */}
        <FinancialCharts 
          transactions={transactions} 
          apps={apps} 
          categories={categories} 
        />

        {/* Transactions Table */}
        <TransactionsTable 
          transactions={transactions} 
          apps={apps} 
          categories={categories} 
        />
      </main>
    </div>
  );
};

export default AdminFinanceiro;
