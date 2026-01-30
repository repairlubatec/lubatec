import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet, DollarSign } from 'lucide-react';
import { FinancialTransaction } from '@/hooks/useFinancialData';

interface FinancialSummaryProps {
  transactions: FinancialTransaction[];
}

const FinancialSummary = ({ transactions }: FinancialSummaryProps) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const cards = [
    {
      title: 'Total Ganhos',
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      bgClass: 'bg-emerald-500/10',
      iconClass: 'text-emerald-500',
      valueClass: 'text-emerald-600',
    },
    {
      title: 'Total Gastos',
      value: formatCurrency(totalExpense),
      icon: TrendingDown,
      bgClass: 'bg-red-500/10',
      iconClass: 'text-red-500',
      valueClass: 'text-red-600',
    },
    {
      title: 'Saldo',
      value: formatCurrency(balance),
      icon: Wallet,
      bgClass: balance >= 0 ? 'bg-blue-500/10' : 'bg-orange-500/10',
      iconClass: balance >= 0 ? 'text-blue-500' : 'text-orange-500',
      valueClass: balance >= 0 ? 'text-blue-600' : 'text-orange-600',
    },
    {
      title: 'Transações',
      value: transactions.length.toString(),
      icon: DollarSign,
      bgClass: 'bg-purple-500/10',
      iconClass: 'text-purple-500',
      valueClass: 'text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${card.bgClass}`}>
              <card.icon className={`h-4 w-4 ${card.iconClass}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.valueClass}`}>
              {card.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FinancialSummary;
