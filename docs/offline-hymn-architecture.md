# Offline Hymn App Architecture (Expo + OSMD)

This blueprint is optimized for:
- full offline usage after install
- hymnbook-style notation/chords rendering
- multi-language hymn switching where hymn numbers differ

## 1. Core approach

Use a **canonical hymn identity** and keep language/number as variants:
- `hymn_work`: one logical hymn across all languages.
- `hymn_variant`: one concrete language/book entry (with its own hymn number).

Use a hybrid rendering strategy:
- default: pre-rendered `SVG/PDF` pages (fast, exact hymnbook look)
- interactive: `OpenSheetMusicDisplay` (OSMD) in `WebView` when needed (transpose, advanced zoom)

## 2. Packages to add

```bash
npx expo install expo-sqlite expo-file-system expo-asset expo-localization
npx expo install react-native-webview
npm i opensheetmusicdisplay vexflow drizzle-orm i18next react-i18next
```

Notes:
- `expo-localization` + `i18next` are for app UI language.
- Hymn content language is handled by your own hymn tables (not only i18n string files).
- Keep all fonts/icons/scripts local; no CDN URLs.

## 3. Database model (SQLite)

Schema file: `docs/sql/001_init.sql`

Main entities:
- `languages`: supported languages metadata
- `hymn_books`: a language-specific hymnal edition
- `hymn_works`: canonical hymn identity
- `hymn_variants`: localized hymn entry with local hymn number
- `hymn_pages`: page-level image assets for fast display
- `hymn_annotations`: optional positional chords/marks
- `hymn_links`: optional manual cross-language mapping fallback
- `favorites`, `recent_hymns`, `app_settings`
- `hymn_search` (FTS5) for offline fast search

## 4. Language switch logic (different hymn numbers)

Never switch by hymn number. Switch by `work_id`.

Primary resolution:
1. Get current `work_id` from active `variant_id`.
2. Find the variant in target language for the same work.
3. Open target variant and show its own local `hymn_number`.

Fallback resolution (if missing):
1. Check `hymn_links` for manual editorial mapping.
2. Show "not available in selected language" with closest alternatives.

Example SQL:

```sql
SELECT v2.id, v2.hymn_number, v2.title
FROM hymn_variants v1
JOIN hymn_works w ON w.id = v1.work_id
JOIN hymn_variants v2 ON v2.work_id = w.id
JOIN hymn_books b2 ON b2.id = v2.book_id
WHERE v1.id = :current_variant_id
  AND b2.language_code = :target_language
LIMIT 1;
```

## 5. Suggested asset layout

```text
assets/
  hymns/
    books/
      en-main/
        manifest.json
        variants/
          hw_001_en_main/
            score.musicxml
            score.pdf
            pages/
              001.svg
              002.svg
            annotations.json
      lg-main/
        manifest.json
        variants/
          hw_001_lg_main/
            score.musicxml
            score.pdf
            pages/
              001.svg
```

Guidelines:
- `variant_id` should be stable and explicit in folder names.
- Put all referenced paths in DB as relative paths under `assets/hymns/...`.
- Use page `SVG` as primary viewer assets; keep `MusicXML` for OSMD mode.

## 6. App code layout (recommended)

```text
src/
  db/
    client.ts
    queries.ts
    migrations/
  features/
    hymns/
      screens/
        HymnListScreen.tsx
        HymnReaderScreen.tsx
      components/
        HymnPageViewer.tsx
        OsmdWebView.tsx
      services/
        hymnRepository.ts
        languageSwitch.ts
  i18n/
    index.ts
webview/
  osmd-viewer.html
  osmd-viewer.js
scripts/
  import/
    build-db.ts
    build-fts.ts
    validate-assets.ts
```

## 7. Offline content pipeline

Build-time scripts should:
1. validate hymn metadata CSV/JSON per language/book
2. verify all files exist (`MusicXML`, `SVG/PDF`, optional annotations)
3. generate `hymns.db` with tables + indexes
4. generate/rebuild FTS data
5. emit per-book `manifest.json` checksums

Runtime should never require internet for hymn loading.

## 8. Performance and size constraints

Important for low-connectivity deployments:
- do not parse MusicXML for every open; render `SVG` first
- lazy-load page images for long hymns
- cache most recent hymns in memory
- keep OSMD for interactive mode only

If app size grows too much with many languages:
- publish per-edition app variants (`en`, `lg`, `sw`) or
- ship one regional bundle with selected language sets

## 9. MVP checklist

1. Local DB loads on first launch in airplane mode.
2. Browse/search by number, title, first line, tune name.
3. Hymn opens with score pages and annotations.
4. Language switch maps by `work_id` and updates hymn number.
5. Favorites + recent work fully offline.
6. App remains functional after force close/restart with no network.
