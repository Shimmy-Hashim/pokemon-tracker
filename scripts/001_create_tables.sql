-- Create current_items table
CREATE TABLE IF NOT EXISTS public.current_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  name TEXT NOT NULL,
  grading_company TEXT,
  grade TEXT,
  date_purchased TEXT NOT NULL,
  purchase_price NUMERIC NOT NULL,
  market_price_when_bought NUMERIC NOT NULL,
  current_market_value NUMERIC NOT NULL,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create sold_items table
CREATE TABLE IF NOT EXISTS public.sold_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  name TEXT NOT NULL,
  grading_company TEXT,
  grade TEXT,
  date_purchased TEXT NOT NULL,
  purchase_price NUMERIC NOT NULL,
  market_price_when_bought NUMERIC NOT NULL,
  date_sold TEXT NOT NULL,
  sold_price NUMERIC NOT NULL,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create grading_items table
CREATE TABLE IF NOT EXISTS public.grading_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  grading_company TEXT NOT NULL,
  date_sent TEXT NOT NULL,
  grading_cost NUMERIC NOT NULL,
  grade TEXT,
  market_price_after_grading NUMERIC,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.current_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sold_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grading_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for current_items
CREATE POLICY "Users can view their own current items"
  ON public.current_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own current items"
  ON public.current_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own current items"
  ON public.current_items FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own current items"
  ON public.current_items FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for sold_items
CREATE POLICY "Users can view their own sold items"
  ON public.sold_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sold items"
  ON public.sold_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sold items"
  ON public.sold_items FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own sold items"
  ON public.sold_items FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for grading_items
CREATE POLICY "Users can view their own grading items"
  ON public.grading_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own grading items"
  ON public.grading_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own grading items"
  ON public.grading_items FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own grading items"
  ON public.grading_items FOR DELETE
  USING (auth.uid() = user_id);
