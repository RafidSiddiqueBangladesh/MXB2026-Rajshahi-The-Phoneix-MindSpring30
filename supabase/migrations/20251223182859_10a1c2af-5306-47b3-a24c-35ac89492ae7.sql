
-- Add region column to market_data to differentiate between local/international
ALTER TABLE public.market_data 
ADD COLUMN IF NOT EXISTS region text DEFAULT 'bangladesh',
ADD COLUMN IF NOT EXISTS region_type text DEFAULT 'district',
ADD COLUMN IF NOT EXISTS country text DEFAULT 'Bangladesh',
ADD COLUMN IF NOT EXISTS country_bn text DEFAULT 'বাংলাদেশ',
ADD COLUMN IF NOT EXISTS parent_location_id uuid REFERENCES public.market_data(id);

-- Create local_markets table for detailed market segments (FMCG, rice, housing, etc.)
CREATE TABLE public.local_markets (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  market_data_id uuid REFERENCES public.market_data(id) ON DELETE CASCADE,
  market_type text NOT NULL, -- 'fmcg', 'rice', 'housing', 'supershop', 'retail', etc.
  market_name text NOT NULL,
  market_name_bn text,
  market_size numeric,
  growth_rate numeric,
  key_players text[],
  market_share jsonb, -- { "player1": 25, "player2": 20 }
  trends text[],
  trends_bn text[],
  description text,
  description_bn text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.local_markets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view local markets"
ON public.local_markets
FOR SELECT
USING (true);

CREATE POLICY "Admins can manage local markets"
ON public.local_markets
FOR ALL
USING (is_admin(auth.uid()));

-- Create trend_sources table for FB/Instagram trending, economist predictions, articles
CREATE TABLE public.trend_sources (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source_type text NOT NULL, -- 'facebook', 'instagram', 'economist', 'newspaper', 'article'
  title text NOT NULL,
  title_bn text,
  description text,
  description_bn text,
  source_url text,
  author text,
  author_bn text,
  publication text,
  publication_bn text,
  published_at timestamp with time zone,
  relevance_score integer DEFAULT 50,
  tags text[],
  image_url text,
  is_featured boolean DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.trend_sources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view trend sources"
ON public.trend_sources
FOR SELECT
USING (true);

CREATE POLICY "Admins can manage trend sources"
ON public.trend_sources
FOR ALL
USING (is_admin(auth.uid()));

-- Create price_elasticity table for elasticity data
CREATE TABLE public.price_elasticity (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  city text NOT NULL,
  city_bn text,
  product_category text NOT NULL,
  product_category_bn text,
  date date NOT NULL,
  elasticity_value numeric NOT NULL,
  price_change_percent numeric,
  demand_change_percent numeric,
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.price_elasticity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view price elasticity"
ON public.price_elasticity
FOR SELECT
USING (true);

CREATE POLICY "Admins can manage price elasticity"
ON public.price_elasticity
FOR ALL
USING (is_admin(auth.uid()));

-- Add triggers for updated_at
CREATE TRIGGER update_local_markets_updated_at
BEFORE UPDATE ON public.local_markets
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_trend_sources_updated_at
BEFORE UPDATE ON public.trend_sources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_price_elasticity_updated_at
BEFORE UPDATE ON public.price_elasticity
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
