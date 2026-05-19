CREATE TABLE public.bucket_list_artists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  artist_name text NOT NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX bucket_list_artists_user_id_idx ON public.bucket_list_artists (user_id);

ALTER TABLE public.bucket_list_artists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bucket list"
  ON public.bucket_list_artists
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own bucket list"
  ON public.bucket_list_artists
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own bucket list"
  ON public.bucket_list_artists
  FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());
