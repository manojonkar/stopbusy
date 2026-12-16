-- ============================================================================
-- KILL BUSYness — B2B Per-Seat Licensing, Cohort Access Gate & Trainer Portal
-- Run this once in Supabase SQL Editor (Project: oictzdcrdqgwawezwjzr)
-- 100% additive — does NOT alter or drop any existing tables or RPCs.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact_name text,
  contact_email text,
  contact_phone text,
  seats_purchased integer NOT NULL DEFAULT 0,
  seats_used integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.seat_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id uuid REFERENCES public.organizations(id) ON DELETE CASCADE,
  seats integer NOT NULL,
  amount numeric DEFAULT 0,
  currency text DEFAULT 'INR',
  invoice_ref text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cohorts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_code text UNIQUE NOT NULL,
  org_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  org_name text,
  facilitator_name text,
  facilitator_email text,
  facilitator_passcode text NOT NULL DEFAULT 'TRAINER2026',
  edition text NOT NULL DEFAULT 'ceolab',
  industry_lock text DEFAULT '',
  max_seats integer NOT NULL DEFAULT 25,
  seats_used integer NOT NULL DEFAULT 0,
  valid_from timestamptz NOT NULL DEFAULT now(),
  valid_until timestamptz NOT NULL DEFAULT (now() + interval '24 hours'),
  is_trial boolean NOT NULL DEFAULT false,
  is_open boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cohort_seats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_code text NOT NULL REFERENCES public.cohorts(cohort_code) ON DELETE CASCADE,
  participant_email text NOT NULL,
  participant_name text,
  claimed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (cohort_code, participant_email)
);

-- Enable RLS with safe RPC-driven access
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seat_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cohort_seats ENABLE ROW LEVEL SECURITY;

-- 1. Participant RPC: Claim or Reconnect a Seat in a Time-Boxed Cohort
CREATE OR REPLACE FUNCTION public.claim_cohort_seat(
  p_cohort_code text,
  p_email text,
  p_name text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_cohort public.cohorts%ROWTYPE;
  v_code text := upper(trim(coalesce(p_cohort_code, '')));
  v_email text := lower(trim(coalesce(p_email, '')));
  v_exists boolean;
BEGIN
  IF v_code = '' THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'INVALID_CODE', 'message', 'Please enter a valid Cohort Code.');
  END IF;

  SELECT * INTO v_cohort FROM public.cohorts WHERE upper(cohort_code) = v_code;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'NOT_FOUND', 'message', 'Cohort code "' || v_code || '" was not found.');
  END IF;

  IF NOT v_cohort.is_open THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'CLOSED', 'message', 'This workshop session is currently closed by the facilitator.');
  END IF;

  IF now() < v_cohort.valid_from THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'NOT_STARTED', 'message', 'This workshop has not opened yet. Starts at ' || to_char(v_cohort.valid_from, 'DD Mon YYYY HH24:MI TZ'));
  END IF;

  IF now() > v_cohort.valid_until THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'EXPIRED', 'message', 'This workshop access window has expired. You can still view your completed results on your Progress Profile.');
  END IF;

  -- Check if this participant already claimed a seat (allow seamless reconnect)
  SELECT EXISTS(
    SELECT 1 FROM public.cohort_seats
    WHERE upper(cohort_code) = v_code AND lower(participant_email) = v_email
  ) INTO v_exists;

  IF NOT v_exists THEN
    IF v_cohort.seats_used >= v_cohort.max_seats THEN
      RETURN jsonb_build_object('ok', false, 'reason', 'FULL', 'message', 'All ' || v_cohort.max_seats || ' seats for Cohort ' || v_code || ' have been claimed. Contact your facilitator.');
    END IF;

    INSERT INTO public.cohort_seats (cohort_code, participant_email, participant_name)
    VALUES (v_cohort.cohort_code, v_email, coalesce(p_name, ''))
    ON CONFLICT (cohort_code, participant_email) DO NOTHING;

    UPDATE public.cohorts
    SET seats_used = (SELECT count(*) FROM public.cohort_seats WHERE cohort_code = v_cohort.cohort_code)
    WHERE id = v_cohort.id
    RETURNING * INTO v_cohort;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'cohort_code', v_cohort.cohort_code,
    'org_name', coalesce(v_cohort.org_name, ''),
    'max_seats', v_cohort.max_seats,
    'seats_used', v_cohort.seats_used,
    'valid_until', v_cohort.valid_until,
    'is_trial', v_cohort.is_trial,
    'industry_lock', coalesce(v_cohort.industry_lock, '')
  );
END;
$$;

-- 2. Facilitator / Cohort Status Lookup (for Pinned License & Expiry Banner)
CREATE OR REPLACE FUNCTION public.get_cohort_license_info(
  p_passcode text,
  p_cohort_code text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_code text := upper(trim(coalesce(p_cohort_code, '')));
  v_cohort public.cohorts%ROWTYPE;
BEGIN
  IF v_code = '' THEN
    RETURN jsonb_build_object('found', false);
  END IF;
  SELECT * INTO v_cohort FROM public.cohorts WHERE upper(cohort_code) = v_code;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('found', false);
  END IF;
  IF p_passcode <> 'MNJ' AND p_passcode <> v_cohort.facilitator_passcode THEN
    RETURN jsonb_build_object('found', false, 'error', 'Unauthorized');
  END IF;
  RETURN jsonb_build_object(
    'found', true,
    'cohort_code', v_cohort.cohort_code,
    'org_name', coalesce(v_cohort.org_name, ''),
    'max_seats', v_cohort.max_seats,
    'seats_used', v_cohort.seats_used,
    'valid_from', v_cohort.valid_from,
    'valid_until', v_cohort.valid_until,
    'is_trial', v_cohort.is_trial,
    'is_open', v_cohort.is_open
  );
END;
$$;

-- 3. Super-Admin RPC: List All Cohorts
CREATE OR REPLACE FUNCTION public.admin_list_cohorts(p_admin_pass text)
RETURNS SETOF public.cohorts
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF p_admin_pass <> 'MNJ' THEN
    RAISE EXCEPTION 'Unauthorized admin passcode';
  END IF;
  RETURN QUERY SELECT * FROM public.cohorts ORDER BY created_at DESC LIMIT 100;
END;
$$;

-- 4. Super-Admin RPC: Create Paid or Trial Cohort
CREATE OR REPLACE FUNCTION public.admin_create_cohort(
  p_admin_pass text,
  p_cohort_code text,
  p_org_name text,
  p_facilitator_name text,
  p_facilitator_email text,
  p_facilitator_passcode text,
  p_max_seats integer,
  p_hours_valid integer DEFAULT 24,
  p_is_trial boolean DEFAULT false,
  p_edition text DEFAULT 'ceolab',
  p_industry_lock text DEFAULT ''
)
RETURNS public.cohorts
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_row public.cohorts%ROWTYPE;
BEGIN
  IF p_admin_pass <> 'MNJ' THEN
    RAISE EXCEPTION 'Unauthorized admin passcode';
  END IF;
  INSERT INTO public.cohorts (
    cohort_code, org_name, facilitator_name, facilitator_email,
    facilitator_passcode, max_seats, valid_from, valid_until,
    is_trial, edition, industry_lock, is_open
  )
  VALUES (
    upper(trim(p_cohort_code)),
    p_org_name,
    p_facilitator_name,
    p_facilitator_email,
    coalesce(nullif(trim(p_facilitator_passcode), ''), 'KB' || floor(random()*9000+1000)::text),
    greatest(1, coalesce(p_max_seats, 25)),
    now(),
    now() + (greatest(1, coalesce(p_hours_valid, 24)) || ' hours')::interval,
    coalesce(p_is_trial, false),
    coalesce(nullif(trim(p_edition), ''), 'ceolab'),
    coalesce(p_industry_lock, ''),
    true
  )
  RETURNING * INTO v_row;
  RETURN v_row;
END;
$$;

-- 5. Super-Admin RPC: Extend Cohort Validity (+24h) or Toggle Open/Closed
CREATE OR REPLACE FUNCTION public.admin_update_cohort(
  p_admin_pass text,
  p_cohort_code text,
  p_extend_hours integer DEFAULT 0,
  p_is_open boolean DEFAULT NULL
)
RETURNS public.cohorts
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_row public.cohorts%ROWTYPE;
BEGIN
  IF p_admin_pass <> 'MNJ' THEN
    RAISE EXCEPTION 'Unauthorized admin passcode';
  END IF;
  UPDATE public.cohorts
  SET
    valid_until = CASE WHEN coalesce(p_extend_hours, 0) > 0 THEN greatest(valid_until, now()) + (p_extend_hours || ' hours')::interval ELSE valid_until END,
    is_open = coalesce(p_is_open, is_open)
  WHERE upper(cohort_code) = upper(trim(p_cohort_code))
  RETURNING * INTO v_row;
  RETURN v_row;
END;
$$;

GRANT EXECUTE ON FUNCTION public.claim_cohort_seat(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_cohort_license_info(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_cohorts(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_create_cohort(text, text, text, text, text, text, integer, integer, boolean, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_update_cohort(text, text, integer, boolean) TO anon, authenticated;
