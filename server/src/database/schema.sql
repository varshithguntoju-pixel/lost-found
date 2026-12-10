-- ====================================================================
-- THE LOST & FOUND DETECTIVE — SUPABASE POSTGRESQL SCHEMA & RLS POLICIES
-- ====================================================================

-- 1. ENUMS
CREATE TYPE report_type_enum AS ENUM ('LOST', 'FOUND');
CREATE TYPE report_status_enum AS ENUM ('OPEN', 'UNCLAIMED', 'MATCHED', 'PENDING_VERIFICATION', 'RECOVERED', 'CLOSED', 'EXPIRED');
CREATE TYPE investigation_status_enum AS ENUM (
  'POTENTIAL_MATCH',
  'AWAITING_VERIFICATION',
  'VERIFICATION_FAILED',
  'AWAITING_STAFF_REVIEW',
  'STAFF_REJECTED',
  'READY_FOR_PICKUP',
  'RECOVERED',
  'CANCELLED',
  'EXPIRED'
);

-- 2. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'staff', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. REPORTS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type report_type_enum NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  primary_color TEXT NOT NULL,
  secondary_colors TEXT[] DEFAULT '{}',
  brand TEXT,
  location TEXT NOT NULL,
  event_timestamp TIMESTAMPTZ NOT NULL,
  image_url TEXT,
  reporter_id UUID REFERENCES public.profiles(id),
  reporter_name TEXT NOT NULL,
  reporter_contact TEXT,
  holding_location TEXT, -- For found items
  status report_status_enum DEFAULT 'OPEN',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. VISUAL ATTRIBUTES (EXTRACTED BY AGENT 1 - GEMINI)
CREATE TABLE IF NOT EXISTS public.visual_attributes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID UNIQUE REFERENCES public.reports(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  primary_color TEXT NOT NULL,
  secondary_colors TEXT[] DEFAULT '{}',
  visible_brand TEXT,
  object_type TEXT NOT NULL,
  distinctive_features TEXT[] DEFAULT '{}',
  confidence_score NUMERIC(3,2) CHECK (confidence_score >= 0.0 AND confidence_score <= 1.0),
  is_ai_extracted BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PRIVATE VERIFICATION RECORDS (AGENT 3 SECURITY — STORED SEPARATELY)
CREATE TABLE IF NOT EXISTS public.private_verification_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID UNIQUE REFERENCES public.reports(id) ON DELETE CASCADE,
  unique_identifiers TEXT[] NOT NULL,
  internal_contents TEXT,
  custom_answers JSONB,
  hashed_answers JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. INVESTIGATIONS TABLE
CREATE TABLE IF NOT EXISTS public.investigations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lost_report_id UUID NOT NULL REFERENCES public.reports(id),
  found_report_id UUID NOT NULL REFERENCES public.reports(id),
  status investigation_status_enum DEFAULT 'POTENTIAL_MATCH',
  match_score INT CHECK (match_score >= 0 AND match_score <= 100),
  score_breakdown JSONB NOT NULL,
  selected_match_id UUID REFERENCES public.reports(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. RECOVERY RECORDS (AGENT 4)
CREATE TABLE IF NOT EXISTS public.recovery_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id UUID UNIQUE REFERENCES public.investigations(id) ON DELETE CASCADE,
  pickup_pass_code TEXT NOT NULL,
  pass_code_hmac TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  staff_reviewer_id UUID REFERENCES public.profiles(id),
  staff_reviewer_name TEXT,
  staff_notes TEXT,
  recovered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. AGENT EVENT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.agent_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id UUID REFERENCES public.investigations(id) ON DELETE CASCADE,
  agent_name TEXT NOT NULL,
  event_type TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  message TEXT NOT NULL,
  sanitized_details JSONB,
  is_demo_data BOOLEAN DEFAULT FALSE
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visual_attributes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.private_verification_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investigations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recovery_records ENABLE ROW LEVEL SECURITY;

-- Reports: Everyone can read public fields of reports
CREATE POLICY "Public reports view policy" ON public.reports
  FOR SELECT USING (true);

-- Reports: Authenticated users can insert reports
CREATE POLICY "Authenticated users insert reports" ON public.reports
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NULL);

-- Private Verification Records: EXTREMELY STRICT — OWNER ONLY or SERVICE ROLE
CREATE POLICY "Private verification owner access policy" ON public.private_verification_records
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.reports r
      WHERE r.id = private_verification_records.report_id
      AND r.reporter_id = auth.uid()
    )
  );

-- Investigations: Users can view their own investigations
CREATE POLICY "Users view relevant investigations" ON public.investigations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.reports r
      WHERE (r.id = investigations.lost_report_id OR r.id = investigations.found_report_id)
      AND (r.reporter_id = auth.uid() OR auth.role() = 'service_role')
    )
  );
