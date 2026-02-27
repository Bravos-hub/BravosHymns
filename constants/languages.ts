export const APP_LANGUAGES = ['English', 'Runyankore', 'Rutoro', 'Luganda'] as const;

export type AppLanguage = (typeof APP_LANGUAGES)[number];
