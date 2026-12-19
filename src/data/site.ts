// Settings Fatima may want to change. Everything shown on the site reads from here
// or from the content files next to it.

export const site = {
  // Contact email shown on the site. Leave empty to hide the email buttons.
  email: 'f.fatemeh.khalili@gmail.com',
  telegram: 'Fatimah_Khalili',
  github: 'https://github.com/FatemehKhalili',
  linkedin: 'https://www.linkedin.com/in/fatemeh-khalili-059a9b197/',
  // Put a PDF in /public (for example public/cv/Fatemeh-Khalili-CV.pdf) and set its path
  // here to show the "Download CV" button. Leave empty to hide it.
  cvPdf: '',
};

export const langs = ['fa', 'en'] as const;
export type Lang = (typeof langs)[number];

export const pages = ['', 'art/', 'academic/'] as const;
export type PageKey = (typeof pages)[number];

export function url(lang: Lang, page: PageKey = '') {
  return `/${lang}/${page}`;
}

export const telegramUrl = `https://t.me/${site.telegram}`;

export function yearNow(lang: Lang) {
  return lang === 'fa'
    ? new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric' }).format(new Date()).replace(/[^۰-۹]/g, '')
    : String(new Date().getFullYear());
}

export function digits(n: number | string, lang: Lang) {
  return lang === 'fa' ? String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]) : String(n);
}
