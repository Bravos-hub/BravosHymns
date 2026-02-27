# Bravos Hymns
Bravos Hymns is an offline-first mobile hymnbook app built with Expo and React Native, designed for reliable use in low-connectivity environments.

## Product Goal
- Provide hymn access without requiring internet after install.
- Support multiple local languages with language-specific hymn catalogs.
- Keep English as a reference language for cross-language alignment.

## Current Features
- First-launch onboarding to choose a default language:
  - Runyankore
  - Rutoro
  - Luganda
- Persistent language preference (stored locally with AsyncStorage).
- Drawer-based navigation (sidebar architecture).
- Home catalog screen with:
  - search input (title and hymn number)
  - scrollable hymn title list (`FlatList`)
- Separate language catalogs for:
  - English (reference)
  - Luganda
  - Runyankore
  - Rutoro
- Brand-based theming (light and dark), including distinct app bar and body surfaces.

## Tech Stack
- Expo SDK 54
- React Native 0.81
- TypeScript
- Expo Router (file-based routing)
- React Navigation Drawer
- AsyncStorage (`@react-native-async-storage/async-storage`)

## Project Structure
```text
app/
  _layout.tsx
  index.tsx
  my-favourites.tsx
  about-us.tsx
  privacy.tsx
  faqs.tsx
  share-app.tsx
  contact-support.tsx
  settings.tsx
components/
  app-drawer-content.tsx
  language-onboarding-screen.tsx
constants/
  languages.ts
  hymn-catalog.ts
  theme.ts
lib/
  language-preference.ts
docs/
  offline-hymn-architecture.md
  sql/001_init.sql
```

## Getting Started
### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npx expo start
```

### 3. Run on platform
```bash
npm run android
npm run ios
npm run web
```

## Available Scripts
- `npm run start` -> starts Expo
- `npm run android` -> opens Android target
- `npm run ios` -> opens iOS target
- `npm run web` -> runs web target
- `npm run lint` -> runs Expo/ESLint checks
- `npm run reset-project` -> resets starter scaffolding script

## Language and Catalog Model
- User default language options are defined in `constants/languages.ts` as:
  - `Runyankore`, `Rutoro`, `Luganda`
- `English` is retained as `REFERENCE_LANGUAGE` for catalog alignment and future mapping workflows.
- Catalog seed data is currently maintained in `constants/hymn-catalog.ts`.

## Offline Architecture Notes
Architecture and data design references:
- `docs/offline-hymn-architecture.md`
- `docs/sql/001_init.sql`

These outline the planned long-term model for hymn works, language variants, and offline data/search architecture.

## Development Notes
- If Metro cache issues occur:
  ```bash
  npx expo start -c
  ```
- To test first-launch language selection again, clear app storage or reinstall the app.

## Roadmap
- Replace seeded catalog entries with official localized hymn titles.
- Add hymn detail screen with score/chord rendering.
- Implement offline favorites/history storage flow.
- Add share/support actions with full behavior.

## License
License is not yet specified.
