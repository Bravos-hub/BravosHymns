PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS languages (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  native_name TEXT NOT NULL,
  is_rtl INTEGER NOT NULL DEFAULT 0 CHECK (is_rtl IN (0, 1))
);

CREATE TABLE IF NOT EXISTS hymn_books (
  id TEXT PRIMARY KEY,
  language_code TEXT NOT NULL REFERENCES languages(code),
  name TEXT NOT NULL,
  edition TEXT,
  publisher TEXT,
  checksum TEXT,
  UNIQUE(language_code, name, edition)
);

CREATE TABLE IF NOT EXISTS hymn_works (
  id TEXT PRIMARY KEY,
  canonical_title TEXT NOT NULL,
  tune_name TEXT,
  meter TEXT,
  source_ref TEXT
);

CREATE TABLE IF NOT EXISTS hymn_variants (
  id TEXT PRIMARY KEY,
  work_id TEXT NOT NULL REFERENCES hymn_works(id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES hymn_books(id) ON DELETE CASCADE,
  hymn_number TEXT NOT NULL,
  title TEXT NOT NULL,
  first_line TEXT,
  key_signature TEXT,
  time_signature TEXT,
  tempo_text TEXT,
  has_chords INTEGER NOT NULL DEFAULT 0 CHECK (has_chords IN (0, 1)),
  asset_dir TEXT NOT NULL,
  musicxml_path TEXT NOT NULL,
  pdf_path TEXT,
  page_count INTEGER NOT NULL DEFAULT 1 CHECK (page_count > 0),
  UNIQUE(book_id, hymn_number),
  UNIQUE(work_id, book_id)
);

CREATE TABLE IF NOT EXISTS hymn_pages (
  variant_id TEXT NOT NULL REFERENCES hymn_variants(id) ON DELETE CASCADE,
  page_no INTEGER NOT NULL CHECK (page_no > 0),
  svg_path TEXT,
  png_path TEXT,
  PRIMARY KEY (variant_id, page_no)
);

CREATE TABLE IF NOT EXISTS hymn_annotations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  variant_id TEXT NOT NULL REFERENCES hymn_variants(id) ON DELETE CASCADE,
  page_no INTEGER NOT NULL CHECK (page_no > 0),
  kind TEXT NOT NULL CHECK (kind IN ('chord', 'rubric', 'marking')),
  label TEXT NOT NULL,
  x REAL NOT NULL,
  y REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS hymn_links (
  from_variant_id TEXT NOT NULL REFERENCES hymn_variants(id) ON DELETE CASCADE,
  to_variant_id TEXT NOT NULL REFERENCES hymn_variants(id) ON DELETE CASCADE,
  reason TEXT NOT NULL DEFAULT 'editor',
  PRIMARY KEY (from_variant_id, to_variant_id)
);

CREATE TABLE IF NOT EXISTS favorites (
  variant_id TEXT PRIMARY KEY REFERENCES hymn_variants(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS recent_hymns (
  variant_id TEXT PRIMARY KEY REFERENCES hymn_variants(id) ON DELETE CASCADE,
  opened_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE VIRTUAL TABLE IF NOT EXISTS hymn_search USING fts5 (
  variant_id UNINDEXED,
  language_code UNINDEXED,
  hymn_number,
  title,
  first_line,
  canonical_title,
  tune_name,
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE INDEX IF NOT EXISTS idx_hymn_books_language ON hymn_books(language_code);
CREATE INDEX IF NOT EXISTS idx_hymn_variants_work ON hymn_variants(work_id);
CREATE INDEX IF NOT EXISTS idx_hymn_variants_book_number ON hymn_variants(book_id, hymn_number);
