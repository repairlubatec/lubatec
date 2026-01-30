import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Settings, Plus, Trash2 } from 'lucide-react';
import { ExpenseCategory, useCreateCategory, useDeleteCategory } from '@/hooks/useFinancialData';
import { useToast } from '@/hooks/use-toast';

interface CategoryManagerProps {
  categories: ExpenseCategory[];
}

const CategoryManager = ({ categories }: CategoryManagerProps) => {
  const [open, setOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'expense' | 'income'>('expense');

  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();
  const { toast } = useToast();

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCategoryName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Digite o nome da categoria.',
      });
      return;
    }

    try {
      await createCategory.mutateAsync({
        name: newCategoryName.trim(),
        type: newCategoryType,
      });

      toast({
        title: 'Sucesso!',
        description: 'Categoria adicionada.',
      });

      setNewCategoryName('');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Falha ao adicionar categoria.',
      });
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await deleteCategory.mutateAsync(id);
      toast({
        title: 'Excluído!',
        description: 'Categoria removida.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: 'Falha ao excluir categoria. Verifique se não há transações vinculadas.',
      });
    }
  };

  const expenseCategories = categories.filter(c => c.type === 'expense');
  const incomeCategories = categories.filter(c => c.type === 'income');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Settings className="h-4 w-4" />
          Categorias
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Gerenciar Categorias</DialogTitle>
        </DialogHeader>

        {/* Add new category form */}
        <form onSubmit={handleAddCategory} className="space-y-3 p-4 bg-muted/50 rounded-lg">
          <Label className="text-sm font-semibold">Nova Categoria</Label>
          <div className="flex gap-2">
            <Input
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Nome da categoria"
              className="flex-1"
            />
            <Select value={newCategoryType} onValueChange={(v) => setNewCategoryType(v as 'expense' | 'income')}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="expense">Gasto</SelectItem>
                <SelectItem value="income">Ganho</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" size="icon" disabled={createCategory.isPending}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* Expense Categories */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-red-600">Categorias de Gastos</Label>
          <div className="space-y-1">
            {expenseCategories.map(cat => (
              <div key={cat.id} className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-950/20 rounded-lg">
                <span className="text-sm">{cat.name}</span>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                      <AlertDialogDescription>
                        Excluir a categoria "{cat.name}"? Transações existentes serão afetadas.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="bg-destructive text-destructive-foreground"
                      >
                        Excluir
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ))}
          </div>
        </div>

        {/* Income Categories */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-emerald-600">Categorias de Ganhos</Label>
          <div className="space-y-1">
            {incomeCategories.map(cat => (
              <div key={cat.id} className="flex items-center justify-between p-2 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg">
                <span className="text-sm">{cat.name}</span>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                      <AlertDialogDescription>
                        Excluir a categoria "{cat.name}"? Transações existentes serão afetadas.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="bg-destructive text-destructive-foreground"
                      >
                        Excluir
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryManager;
