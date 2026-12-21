-- ============================================
-- Sweden study guide registrations
-- ============================================

CREATE TABLE IF NOT EXISTS public.sweden_guide_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
  email TEXT NOT NULL UNIQUE CHECK (email = lower(email)),
  application_stage TEXT NOT NULL CHECK (
    application_stage IN ('exploring', 'preparing', 'applying', 'admitted')
  ),
  accepted_terms BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sweden_guide_registrations_created
  ON public.sweden_guide_registrations(created_at DESC);

ALTER TABLE public.sweden_guide_registrations ENABLE ROW LEVEL SECURITY;

-- Registrations are created only through the server route using the service role.
-- No browser-facing policies are required.
