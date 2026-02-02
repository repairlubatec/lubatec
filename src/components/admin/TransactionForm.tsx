import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { useCreateTransaction, App, ExpenseCategory } from '@/hooks/useFinancialData';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { useToast } from '@/hooks/use-toast';
import AppIcon from './AppIcon';

interface TransactionFormProps {
  apps: App[];
  categories: ExpenseCategory[];
}

const NO_APP_VALUE = '__none__';

const TransactionForm = ({ apps, categories }: TransactionFormProps) => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [appId, setAppId] = useState<string>(NO_APP_VALUE);
  const [categoryId, setCategoryId] = useState<string>('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionDate, setTransactionDate] = useState(new Date().toISOString().split('T')[0]);

  const createTransaction = useCreateTransaction();
  const { adminEmail } = useAdminAuth();
  const { toast } = useToast();

  const filteredCategories = categories.filter(c => c.type === type);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!categoryId || !description || !amount || !adminEmail) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Preencha todos os campos obrigatórios.',
      });
      return;
    }

    try {
      await createTransaction.mutateAsync({
        app_id: appId === NO_APP_VALUE ? null : appId,
        category_id: categoryId,
        description,
        amount: parseFloat(amount),
        type,
        transaction_date: transactionDate,
        created_by: adminEmail,
      });

      toast({
        title: 'Sucesso!',
        description: 'Transação adicionada com sucesso.',
      });

      // Reset form
      setAppId(NO_APP_VALUE);
      setCategoryId('');
      setDescription('');
      setAmount('');
      setTransactionDate(new Date().toISOString().split('T')[0]);
      setOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Falha ao adicionar transação.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nova Transação
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Adicionar Transação</DialogTitle>
          <DialogDescription>
            Registre um gasto ou ganho e ele aparecerá no dashboard.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={type === 'income' ? 'default' : 'outline'}
              onClick={() => {
                setType('income');
                setCategoryId('');
              }}
              className={type === 'income' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
            >
              Ganho
            </Button>
            <Button
              type="button"
              variant={type === 'expense' ? 'default' : 'outline'}
              onClick={() => {
                setType('expense');
                setCategoryId('');
              }}
              className={type === 'expense' ? 'bg-red-600 hover:bg-red-700' : ''}
            >
              Gasto
            </Button>
          </div>

          {/* App (optional) */}
          <div className="space-y-2">
            <Label>Aplicativo (opcional)</Label>
            <Select value={appId} onValueChange={setAppId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um app" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NO_APP_VALUE}>Nenhum</SelectItem>
                {apps.map(app => (
                  <SelectItem key={app.id} value={app.id}>
                    <div className="flex items-center gap-2">
                      <AppIcon iconName={app.icon_name} size="sm" />
                      {app.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>Categoria *</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                {filteredCategories.map(cat => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label>Descrição *</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva a transação..."
              required
            />
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label>Valor (Kz) *</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label>Data *</Label>
            <Input
              type="date"
              value={transactionDate}
              onChange={(e) => setTransactionDate(e.target.value)}
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={createTransaction.isPending}
          >
            {createTransaction.isPending ? 'Salvando...' : 'Salvar Transação'}
            </Button>
          </form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionForm;
