import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import { FinancialTransaction, App, ExpenseCategory } from '@/hooks/useFinancialData';
import AppIcon from './AppIcon';

interface FinancialChartsProps {
  transactions: FinancialTransaction[];
  apps: App[];
  categories: ExpenseCategory[];
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'];

const FinancialCharts = ({ transactions, apps, categories }: FinancialChartsProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Data by category (expenses)
  const expensesByCategory = categories
    .filter(c => c.type === 'expense')
    .map(category => {
      const total = transactions
        .filter(t => t.category_id === category.id && t.type === 'expense')
        .reduce((sum, t) => sum + Number(t.amount), 0);
      return { name: category.name, value: total };
    })
    .filter(item => item.value > 0);

  // Data by app
  const dataByApp = apps.map(app => {
    const appTransactions = transactions.filter(t => t.app_id === app.id);
    const income = appTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const expense = appTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return {
      name: app.name,
      icon_name: app.icon_name,
      Ganhos: income,
      Gastos: expense,
      Lucro: income - expense,
    };
  });

  // Monthly data
  const monthlyData = transactions.reduce((acc, t) => {
    const date = new Date(t.transaction_date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthName = date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' });
    
    if (!acc[monthKey]) {
      acc[monthKey] = { month: monthName, Ganhos: 0, Gastos: 0 };
    }
    
    if (t.type === 'income') {
      acc[monthKey].Ganhos += Number(t.amount);
    } else {
      acc[monthKey].Gastos += Number(t.amount);
    }
    
    return acc;
  }, {} as Record<string, { month: string; Ganhos: number; Gastos: number }>);

  const monthlyChartData = Object.values(monthlyData).slice(-12);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Expenses by Category Pie Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">Gastos por Categoria</CardTitle>
        </CardHeader>
        <CardContent>
          {expensesByCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expensesByCategory.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              Sem dados de gastos
            </div>
          )}
        </CardContent>
      </Card>

      {/* Revenue by App Bar Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg">Desempenho por App</CardTitle>
        </CardHeader>
        <CardContent>
          {dataByApp.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataByApp} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="Ganhos" fill="#10B981" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Gastos" fill="#EF4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              Sem dados de apps
            </div>
          )}
        </CardContent>
      </Card>

      {/* Monthly Trend Line Chart */}
      <Card className="border-0 shadow-lg lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Evolução Mensal</CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
                <Line type="monotone" dataKey="Ganhos" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981' }} />
                <Line type="monotone" dataKey="Gastos" stroke="#EF4444" strokeWidth={3} dot={{ fill: '#EF4444' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-muted-foreground">
              Sem dados mensais
            </div>
          )}
        </CardContent>
      </Card>

      {/* App Cards */}
      <Card className="border-0 shadow-lg lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Resumo por Aplicativo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {apps.map((app, index) => {
              const appData = dataByApp.find(d => d.name === app.name);
              return (
                <div
                  key={app.id}
                  className="p-4 rounded-xl bg-gradient-to-br from-muted/50 to-muted border border-border/50"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <AppIcon iconName={app.icon_name} size="md" />
                    <h4 className="font-semibold text-sm">{app.name}</h4>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ganhos:</span>
                      <span className="text-emerald-600 font-medium">
                        {formatCurrency(appData?.Ganhos || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gastos:</span>
                      <span className="text-red-600 font-medium">
                        {formatCurrency(appData?.Gastos || 0)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1 border-t">
                      <span className="text-muted-foreground">Lucro:</span>
                      <span className={`font-bold ${(appData?.Lucro || 0) >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                        {formatCurrency(appData?.Lucro || 0)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FinancialCharts;
