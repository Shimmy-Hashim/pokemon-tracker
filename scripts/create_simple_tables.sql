-- Create simplified single-user database structure
-- No authentication, no user management, just pure data

-- Drop existing tables if they exist
DROP TABLE IF EXISTS public.current_items CASCADE;
DROP TABLE IF EXISTS public.sold_items CASCADE;
DROP TABLE IF EXISTS public.grading_items CASCADE;

-- Create current_items table (simplified - no user_id)
CREATE TABLE public.current_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_type TEXT NOT NULL DEFAULT 'slab',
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

-- Create sold_items table (simplified - no user_id)
CREATE TABLE public.sold_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_type TEXT NOT NULL DEFAULT 'slab',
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

-- Create grading_items table (simplified - no user_id)

CREATE TABLE public.grading_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- No RLS policies needed - data is public to the app
