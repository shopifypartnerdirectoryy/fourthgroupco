CREATE TABLE public.contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  book_title text,
  service_interest text NOT NULL,
  message text NOT NULL,
  consent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'replied', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_requests TO anon, authenticated;
GRANT SELECT, UPDATE ON public.contact_requests TO authenticated;
GRANT ALL ON public.contact_requests TO service_role;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit valid contact requests" ON public.contact_requests
FOR INSERT TO anon, authenticated WITH CHECK (
  status = 'new'
  AND consent = true
  AND char_length(trim(full_name)) BETWEEN 2 AND 120
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (book_title IS NULL OR char_length(trim(book_title)) BETWEEN 1 AND 200)
  AND char_length(trim(service_interest)) BETWEEN 1 AND 120
  AND char_length(trim(message)) BETWEEN 1 AND 2000
);
CREATE POLICY "Admins can read contact requests" ON public.contact_requests
FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can update contact request status" ON public.contact_requests
FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE INDEX contact_requests_created_at_idx ON public.contact_requests (created_at DESC);