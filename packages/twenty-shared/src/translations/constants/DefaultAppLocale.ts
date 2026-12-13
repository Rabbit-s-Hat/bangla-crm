import { type AppLocale } from './AppLocales';

// Bangla-first build: the locale a visitor gets before they ever pick one.
// (English remains SOURCE_LOCALE, so untranslated strings still fall back to it.)
export const DEFAULT_APP_LOCALE: AppLocale = 'bn-BD';
