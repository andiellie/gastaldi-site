import { ui, languages, defaultLang, type Lang } from './ui';

export const langs = Object.keys(languages) as Lang[];

export function isLang(v: string | undefined): v is Lang {
  return !!v && v in languages;
}
export function getT(lang: Lang) {
  return ui[lang];
}
/** Build an internal path with the language prefix: path('es', '/case-studies') -> /es/case-studies */
export function path(lang: Lang, p = '') {
  return `/${lang}${p}`;
}
/** Same page in another language, from the current pathname. */
export function switchPath(pathname: string, to: Lang) {
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, '');
  return `/${to}${rest || '/'}`;
}
export { defaultLang };
