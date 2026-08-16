-- DIGITAL CULTURAL ECOSYSTEM SCHEMA EXPANSION
-- Adds Museum, Learning Hub, Diaspora, Tourism, and Donations

-- 1. DIGITAL MUSEUM ARTIFACTS
CREATE TABLE public.museum_artifacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  history TEXT,
  origin_location_id UUID REFERENCES public.locations(id) ON DELETE SET NULL,
  media_id UUID REFERENCES public.media_library(id) ON DELETE SET NULL,
  audio_narration_id UUID REFERENCES public.media_library(id) ON DELETE SET NULL,
  category TEXT NOT NULL, -- ARTIFACT, WEAPON, INSTRUMENT, MASK, REGALIA, ART, DOCUMENT
  era TEXT,
  status TEXT DEFAULT 'PUBLISHED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CULTURAL LEARNING HUB
CREATE TABLE public.learning_modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- LANGUAGE, PROVERB, STORY, SONG, QUIZ
  content_json JSONB NOT NULL DEFAULT '{}',
  difficulty_level TEXT, -- BEGINNER, INTERMEDIATE, ADVANCED
  media_id UUID REFERENCES public.media_library(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'PUBLISHED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. DIASPORA HUB
CREATE TABLE public.diaspora_chapters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  country TEXT NOT NULL,
  city TEXT,
  association_name TEXT NOT NULL,
  description TEXT,
  website_url TEXT,
  contact_email TEXT,
  president_name TEXT,
  status TEXT DEFAULT 'ACTIVE',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TOURISM GUIDE
CREATE TABLE public.tourism_spots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- HOTEL, RESTAURANT, LANDMARK, AIRPORT, TRANSPORT
  location_id UUID REFERENCES public.locations(id) ON DELETE CASCADE,
  description TEXT,
  contact_info JSONB,
  coordinates JSONB,
  media_id UUID REFERENCES public.media_library(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'PUBLISHED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. DONATIONS & SPONSORSHIP
CREATE TABLE public.donations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_name TEXT,
  is_anonymous BOOLEAN DEFAULT false,
  amount DECIMAL(12, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'NGN',
  message TEXT,
  status TEXT DEFAULT 'COMPLETED',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  tier TEXT NOT NULL, -- PLATINUM, GOLD, SILVER, PARTNER
  logo_media_id UUID REFERENCES public.media_library(id) ON DELETE SET NULL,
  website_url TEXT,
  status TEXT DEFAULT 'ACTIVE',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. LIVE STREAMS
CREATE TABLE public.live_streams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  provider TEXT NOT NULL, -- YOUTUBE, VIMEO, MUX
  stream_key_or_url TEXT NOT NULL,
  scheduled_start TIMESTAMPTZ,
  scheduled_end TIMESTAMPTZ,
  status TEXT DEFAULT 'SCHEDULED', -- SCHEDULED, LIVE, ENDED, ARCHIVED
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add updated_at triggers
CREATE TRIGGER update_museum_artifacts_updated_at BEFORE UPDATE ON public.museum_artifacts FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_learning_modules_updated_at BEFORE UPDATE ON public.learning_modules FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_diaspora_chapters_updated_at BEFORE UPDATE ON public.diaspora_chapters FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_tourism_spots_updated_at BEFORE UPDATE ON public.tourism_spots FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE ON public.sponsors FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_live_streams_updated_at BEFORE UPDATE ON public.live_streams FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- RLS Policies (Public read, Admin write)
ALTER TABLE public.museum_artifacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read museum" ON public.museum_artifacts FOR SELECT USING (status = 'PUBLISHED');

ALTER TABLE public.learning_modules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read learning" ON public.learning_modules FOR SELECT USING (status = 'PUBLISHED');

ALTER TABLE public.diaspora_chapters ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read diaspora" ON public.diaspora_chapters FOR SELECT USING (status = 'ACTIVE');

ALTER TABLE public.tourism_spots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read tourism" ON public.tourism_spots FOR SELECT USING (status = 'PUBLISHED');

ALTER TABLE public.sponsors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read sponsors" ON public.sponsors FOR SELECT USING (status = 'ACTIVE');

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read completed donations" ON public.donations FOR SELECT USING (status = 'COMPLETED');
