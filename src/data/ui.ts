import type { Lang } from './site';

// Interface strings, one block per language.
export const ui = {
  fa: {
    name: 'فاطمه خلیلی',
    otherName: 'Fatemeh Khalili',
    langName: 'فارسی',
    switchLabel: 'English',
    switchShort: 'EN',
    langNav: 'زبان',
    sectionsNav: 'بخش‌ها',
    skip: 'رفتن به محتوا',
    art: 'هنر و طراحی',
    academic: 'آکادمیک و حرفه‌ای',
    home: 'خانه',
    email: 'ارسال ایمیل',
    telegram: 'تلگرام',
    close: 'بستن',
    prev: 'قبلی',
    next: 'بعدی',
    soon: 'تصویرهای این پرونده به‌زودی اضافه می‌شوند.',
    footer: 'ساخته‌شده با Astro',
  },
  en: {
    name: 'Fatemeh Khalili',
    otherName: 'فاطمه خلیلی',
    langName: 'English',
    switchLabel: 'فارسی',
    switchShort: 'FA',
    langNav: 'Language',
    sectionsNav: 'Sections',
    skip: 'Skip to content',
    art: 'Art & Design',
    academic: 'Academic & Professional',
    home: 'Home',
    email: 'Send an email',
    telegram: 'Telegram',
    close: 'Close',
    prev: 'Previous',
    next: 'Next',
    soon: 'Pictures for this case are coming soon.',
    footer: 'Built with Astro',
  },
} satisfies Record<Lang, Record<string, string>>;

export const home = {
  fa: {
    title: 'فاطمه خلیلی | هنر و طراحی، پژوهش و مهندسی',
    description:
      'فاطمه خلیلی، مهندس کامپیوتر با تمرکز روی هوش مصنوعی در سلامت و طراح گرافیک. نمونه‌کارهای طراحی، پژوهش‌ها و رزومه.',
    intro:
      'مهندس کامپیوتر با تمرکز روی هوش مصنوعی در سلامت، و طراح گرافیکی که شش سال برای رویدادها و آموزش تصویر ساخته است.',
    artLine: 'پوستر، هویت رویداد و تصویر برای آموزش؛ شش سال کار برای انجمن‌ها و رویدادهای علمی.',
    artCta: 'دیدن پرونده‌ی آثار',
    acadLine: 'پژوهش، رزومه، تدریس و پروژه‌ها؛ مرتب و خلاصه.',
    acadCta: 'دیدن رزومه و پژوهش‌ها',
  },
  en: {
    title: 'Fatemeh Khalili | Art & design, research and engineering',
    description:
      'Fatemeh Khalili, a computer engineer focused on AI in healthcare and a graphic designer. Design work, research and CV.',
    intro:
      'A computer engineer focused on AI in healthcare, and a graphic designer who has spent six years making pictures for events and teaching.',
    artLine: 'Posters, event identities and pictures for teaching: six years of work for student clubs and science events.',
    artCta: 'See the case files',
    acadLine: 'Research, CV, teaching and projects, in one clear place.',
    acadCta: 'See CV and research',
  },
} satisfies Record<Lang, Record<string, string>>;

export const artPage = {
  fa: {
    title: 'هنر و طراحی | فاطمه خلیلی',
    description: 'پرونده‌ی آثار گرافیک فاطمه خلیلی: پوستر، هویت رویداد و محتوای بصری آموزشی و طراحی رابط کاربری برای APACHEE، ACM، رستا، کارسوق مهرگان و AICup.',
    kicker: 'GRAPHIC WORKS',
    hero: 'طراحی',
    heroText: 'پوستر، هویت رویداد و تصویر برای آموزش؛ شش سال کار برای انجمن‌ها، مسابقه‌ها و رویدادهای علمی.',
    works: 'آثار',
    caseWord: 'پرونده‌ی',
    tools: 'ابزارها',
    toolsList: 'Photoshop، Illustrator، Premiere Pro، Figma',
    contactTitle: 'پوستر بعدی را با هم بسازیم',
    contactNav: 'سفارش',
    painting: 'نقاشی',
    paintingSub: 'کارهای دستی',
    others: 'همکاری‌های دیگر',
  },
  en: {
    title: 'Art & Design | Fatemeh Khalili',
    description: 'Graphic design case files by Fatemeh Khalili: posters, event identities and educational visuals and UI design for APACHEE, ACM, Rasta, Karsoogh Mehregan and AICup.',
    kicker: 'GRAPHIC WORKS',
    hero: 'DESIGN',
    heroText: 'Posters, event identities and pictures for teaching: six years of work for student clubs, competitions and science events.',
    works: 'Works',
    caseWord: 'Case:',
    tools: 'Tools',
    toolsList: 'Photoshop, Illustrator, Premiere Pro, Figma',
    contactTitle: 'Let’s make the next poster together',
    contactNav: 'Commission',
    painting: 'Painting',
    paintingSub: 'Hand-painted work',
    others: 'Other collaborations',
  },
} satisfies Record<Lang, Record<string, string>>;
