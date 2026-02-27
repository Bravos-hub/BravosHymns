export const REFERENCE_LANGUAGE = 'English' as const;

export const USER_DEFAULT_LANGUAGES = ['Runyankore', 'Rutoro', 'Luganda'] as const;

export const CATALOG_LANGUAGES = [REFERENCE_LANGUAGE, ...USER_DEFAULT_LANGUAGES] as const;

export type CatalogLanguage = (typeof CATALOG_LANGUAGES)[number];
export type UserDefaultLanguage = (typeof USER_DEFAULT_LANGUAGES)[number];
