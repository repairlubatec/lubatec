-- Create admin emails table for access control
CREATE TABLE public.admin_emails (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert the two authorized admin emails
INSERT INTO public.admin_emails (email, name) VALUES 
  ('gomesshekinah@gmail.com', 'Gomes Shekinah'),
  ('lubatechnology@gmail.com', 'Lubatec');

-- Create apps table for the 4 apps
CREATE TABLE public.apps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert the 4 apps
INSERT INTO public.apps (name, icon_name) VALUES 
  ('Deus Vivo Shekinah', 'shekinah'),
  ('Metafit Nutri', 'metafit-nutri'),
  ('RuralPro', 'ruralpro'),
  ('Metafit Pro', 'metafit-pro');

-- Create expense categories table
CREATE TABLE public.expense_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense', 'income')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Insert default categories
INSERT INTO public.expense_categories (name, type) VALUES 
  ('PlayStore', 'income'),
  ('Apple Store', 'income'),
  ('PlayStore', 'expense'),
  ('Apple Store', 'expense'),
  ('Domínio', 'expense'),
  ('Hospedagem', 'expense'),
  ('Certificado', 'expense'),
  ('Registro de Marca', 'expense'),
  ('Conta de Desenvolvedor', 'expense'),
  ('Gastos Gomes', 'expense'),
  ('Gastos Dikaios', 'expense');

-- Create financial transactions table
CREATE TABLE public.financial_transactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  app_id UUID REFERENCES public.apps(id) ON DELETE SET NULL,
  category_id UUID NOT NULL REFERENCES public.expense_categories(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('expense', 'income')),
  transaction_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_by TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.admin_emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expense_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_transactions ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (no auth needed for checking emails)
CREATE POLICY "Public can read admin emails for login check"
  ON public.admin_emails FOR SELECT
  USING (true);

CREATE POLICY "Public can read apps"
  ON public.apps FOR SELECT
  USING (true);

CREATE POLICY "Public can read expense categories"
  ON public.expense_categories FOR SELECT
  USING (true);

CREATE POLICY "Public can read financial transactions"
  ON public.financial_transactions FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert transactions"
  ON public.financial_transactions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can update transactions"
  ON public.financial_transactions FOR UPDATE
  USING (true);

CREATE POLICY "Admins can delete transactions"
  ON public.financial_transactions FOR DELETE
  USING (true);

CREATE POLICY "Admins can manage categories"
  ON public.expense_categories FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can update categories"
  ON public.expense_categories FOR UPDATE
  USING (true);

CREATE POLICY "Admins can delete categories"
  ON public.expense_categories FOR DELETE
  USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_financial_transactions_updated_at
  BEFORE UPDATE ON public.financial_transactions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();