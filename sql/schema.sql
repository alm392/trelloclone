CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  full_name text
);

CREATE TABLE IF NOT EXISTS boards (
  id text PRIMARY KEY,
  name text NOT NULL,
  date_created text,
  created_by text REFERENCES users(id),
  background_image text,
  users text[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS columns (
  id text PRIMARY KEY,
  board_id text REFERENCES boards(id),
  board_name text,
  column_name text,
  date_created text,
  user_id text,
  sequence integer
);

CREATE TABLE IF NOT EXISTS cards (
  id text PRIMARY KEY,
  board_id text REFERENCES boards(id),
  column_id text REFERENCES columns(id),
  title text,
  type text,
  date_created text,
  user_id text,
  sequence integer,
  description text
);

CREATE TABLE IF NOT EXISTS tokens (
  token text PRIMARY KEY,
  user_id text,
  status text,
  email text,
  board_id text
);
