BEGIN;

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY,
  name varchar(80) NOT NULL CHECK (char_length(btrim(name)) >= 2),
  email varchar(254) NOT NULL CHECK (char_length(btrim(email)) > 0),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 12 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_enquiries_created_at_id_idx
  ON contact_enquiries (created_at DESC, id DESC);

COMMIT;
