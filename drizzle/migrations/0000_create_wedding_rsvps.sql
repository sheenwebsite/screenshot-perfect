CREATE TABLE public.wedding_rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  guest_count integer NOT NULL,
  attendance text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT wedding_rsvps_guest_name_length CHECK (char_length(btrim(guest_name)) BETWEEN 1 AND 100),
  CONSTRAINT wedding_rsvps_guest_count_range CHECK (guest_count BETWEEN 1 AND 20),
  CONSTRAINT wedding_rsvps_attendance_valid CHECK (attendance IN ('attending', 'declined')),
  CONSTRAINT wedding_rsvps_message_length CHECK (message IS NULL OR char_length(message) <= 1000)
);

GRANT INSERT ON public.wedding_rsvps TO anon, authenticated;
GRANT ALL ON public.wedding_rsvps TO service_role;

ALTER TABLE public.wedding_rsvps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Guests can submit wedding responses" ON public.wedding_rsvps
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(btrim(guest_name)) BETWEEN 1 AND 100
    AND guest_count BETWEEN 1 AND 20
    AND attendance IN ('attending', 'declined')
    AND (message IS NULL OR char_length(message) <= 1000)
  );