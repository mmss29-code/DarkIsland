import { en } from './en';
import { pt } from './pt';

// Dicionários de textos usados pela interface nas versões portuguesa e inglesa.
export const translations = { pt, en };
export type Translations = (typeof translations)['pt' | 'en'];
