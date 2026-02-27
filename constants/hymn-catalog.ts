import type { CatalogLanguage } from '@/constants/languages';

export type HymnCatalogItem = {
  id: string;
  number: number;
  title: string;
};

const englishCatalog: HymnCatalogItem[] = [
  { id: 'h-1', number: 1, title: 'Holy, Holy, Holy' },
  { id: 'h-2', number: 2, title: 'Hallelujah, Praise the Father' },
  { id: 'h-3', number: 3, title: 'Hallelujah, Praise the True God' },
  { id: 'h-4', number: 4, title: 'I Love Thy Kingdom, Lord' },
  { id: 'h-5', number: 5, title: "This Is My Father's World" },
  { id: 'h-6', number: 6, title: 'The Spacious Firmament on High' },
  { id: 'h-7', number: 7, title: 'Joyful, Joyful, We Adore Thee' },
  { id: 'h-8', number: 8, title: 'O Come and Sing Unto the Lord' },
  { id: 'h-9', number: 9, title: 'All People That on Earth Do Dwell' },
  { id: 'h-10', number: 10, title: 'Glory to Jesus' },
  { id: 'h-11', number: 11, title: 'I Rejoice, for Jesus Walketh by My Side' },
  { id: 'h-12', number: 12, title: 'When I Can Read My Title Clear' },
  { id: 'h-13', number: 13, title: 'No, Not One' },
  { id: 'h-14', number: 14, title: 'Welcome, Delightful Morn' },
  { id: 'h-15', number: 15, title: 'Ye Servants of God' },
];

const lugandaCatalog: HymnCatalogItem[] = [
  { id: 'lg-1', number: 1, title: 'Oluyimba 1 - Holy, Holy, Holy' },
  { id: 'lg-2', number: 2, title: 'Oluyimba 2 - Hallelujah, Praise the Father' },
  { id: 'lg-3', number: 3, title: 'Oluyimba 3 - Hallelujah, Praise the True God' },
  { id: 'lg-4', number: 4, title: 'Oluyimba 4 - I Love Thy Kingdom, Lord' },
  { id: 'lg-5', number: 5, title: "Oluyimba 5 - This Is My Father's World" },
  { id: 'lg-6', number: 6, title: 'Oluyimba 6 - The Spacious Firmament on High' },
  { id: 'lg-7', number: 7, title: 'Oluyimba 7 - Joyful, Joyful, We Adore Thee' },
  { id: 'lg-8', number: 8, title: 'Oluyimba 8 - O Come and Sing Unto the Lord' },
  { id: 'lg-9', number: 9, title: 'Oluyimba 9 - All People That on Earth Do Dwell' },
  { id: 'lg-10', number: 10, title: 'Oluyimba 10 - Glory to Jesus' },
  { id: 'lg-11', number: 11, title: 'Oluyimba 11 - I Rejoice, for Jesus Walketh by My Side' },
  { id: 'lg-12', number: 12, title: 'Oluyimba 12 - When I Can Read My Title Clear' },
  { id: 'lg-13', number: 13, title: 'Oluyimba 13 - No, Not One' },
  { id: 'lg-14', number: 14, title: 'Oluyimba 14 - Welcome, Delightful Morn' },
  { id: 'lg-15', number: 15, title: 'Oluyimba 15 - Ye Servants of God' },
];

const runyankoreCatalog: HymnCatalogItem[] = [
  { id: 'rk-1', number: 1, title: 'Ekizina 1 - Holy, Holy, Holy' },
  { id: 'rk-2', number: 2, title: 'Ekizina 2 - Hallelujah, Praise the Father' },
  { id: 'rk-3', number: 3, title: 'Ekizina 3 - Hallelujah, Praise the True God' },
  { id: 'rk-4', number: 4, title: 'Ekizina 4 - I Love Thy Kingdom, Lord' },
  { id: 'rk-5', number: 5, title: "Ekizina 5 - This Is My Father's World" },
  { id: 'rk-6', number: 6, title: 'Ekizina 6 - The Spacious Firmament on High' },
  { id: 'rk-7', number: 7, title: 'Ekizina 7 - Joyful, Joyful, We Adore Thee' },
  { id: 'rk-8', number: 8, title: 'Ekizina 8 - O Come and Sing Unto the Lord' },
  { id: 'rk-9', number: 9, title: 'Ekizina 9 - All People That on Earth Do Dwell' },
  { id: 'rk-10', number: 10, title: 'Ekizina 10 - Glory to Jesus' },
  { id: 'rk-11', number: 11, title: 'Ekizina 11 - I Rejoice, for Jesus Walketh by My Side' },
  { id: 'rk-12', number: 12, title: 'Ekizina 12 - When I Can Read My Title Clear' },
  { id: 'rk-13', number: 13, title: 'Ekizina 13 - No, Not One' },
  { id: 'rk-14', number: 14, title: 'Ekizina 14 - Welcome, Delightful Morn' },
  { id: 'rk-15', number: 15, title: 'Ekizina 15 - Ye Servants of God' },
];

const rutoroCatalog: HymnCatalogItem[] = [
  { id: 'rt-1', number: 1, title: 'Orwembo 1 - Holy, Holy, Holy' },
  { id: 'rt-2', number: 2, title: 'Orwembo 2 - Hallelujah, Praise the Father' },
  { id: 'rt-3', number: 3, title: 'Orwembo 3 - Hallelujah, Praise the True God' },
  { id: 'rt-4', number: 4, title: 'Orwembo 4 - I Love Thy Kingdom, Lord' },
  { id: 'rt-5', number: 5, title: "Orwembo 5 - This Is My Father's World" },
  { id: 'rt-6', number: 6, title: 'Orwembo 6 - The Spacious Firmament on High' },
  { id: 'rt-7', number: 7, title: 'Orwembo 7 - Joyful, Joyful, We Adore Thee' },
  { id: 'rt-8', number: 8, title: 'Orwembo 8 - O Come and Sing Unto the Lord' },
  { id: 'rt-9', number: 9, title: 'Orwembo 9 - All People That on Earth Do Dwell' },
  { id: 'rt-10', number: 10, title: 'Orwembo 10 - Glory to Jesus' },
  { id: 'rt-11', number: 11, title: 'Orwembo 11 - I Rejoice, for Jesus Walketh by My Side' },
  { id: 'rt-12', number: 12, title: 'Orwembo 12 - When I Can Read My Title Clear' },
  { id: 'rt-13', number: 13, title: 'Orwembo 13 - No, Not One' },
  { id: 'rt-14', number: 14, title: 'Orwembo 14 - Welcome, Delightful Morn' },
  { id: 'rt-15', number: 15, title: 'Orwembo 15 - Ye Servants of God' },
];

export const HYMN_CATALOG_BY_LANGUAGE: Record<CatalogLanguage, HymnCatalogItem[]> = {
  English: englishCatalog,
  Luganda: lugandaCatalog,
  Runyankore: runyankoreCatalog,
  Rutoro: rutoroCatalog,
};
