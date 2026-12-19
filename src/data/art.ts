// Art & design "case files" (پرونده‌ها).
// Each case reads its pictures from a subfolder of /Portfolio. To add work, drop
// PNG/JPG/WebP files into that folder: they appear on the site in filename order.
// Optional: add a caption for a file in `captions` (key = filename without extension).

export type Bi = { fa: string; en: string };

export type ArtCase = {
  id: string;
  folder: string; // subfolder of /Portfolio
  title: Bi;
  org: Bi;
  dates: Bi;
  role: Bi;
  lede?: Bi; // big poster-style line
  text: Bi;
  tone: 'paper' | 'yellow' | 'blue' | 'black';
  captions?: Record<string, Bi>;
};

export const artCases: ArtCase[] = [
  {
    id: 'apachee',
    folder: 'CTF',
    title: { fa: 'CTF x EscapeRoom', en: 'CTF x EscapeRoom' },
    org: {
      fa: 'باشگاه APACHEE، انجمن امنیت کامپیوتر دانشگاه صنعتی اصفهان',
      en: 'APACHEE Club, the computer security association of Isfahan University of Technology',
    },
    dates: { fa: 'اسفند ۱۴۰۲ تا اردیبهشت ۱۴۰۴', en: 'Mar 2024 to May 2025' },
    role: { fa: 'سرپرست تیم گرافیک', en: 'Head of the graphic design team' },
    lede: {
      fa: 'یک ماز، نور سبز ترمینال و یک معما برای شکستن:',
      en: 'A maze, a green terminal glow and one puzzle to crack:',
    },
    text: {
      fa: 'تیم گرافیک باشگاه را رهبری کردم و برای کارگاه‌ها و دو رویداد ترکیبی CTF و اتاق فرار، تصویر و معما ساختم. نسخه‌ی دوم با نام Escapachee را از پوستر تا کارت شناسایی برگزارکنندگان طراحی کردم.',
      en: 'I led the club’s graphic design team and made the visuals and puzzles for its workshops and two hybrid CTF and escape-room events. For the second edition, Escapachee, I designed everything from the poster to the organisers’ ID cards.',
    },
    tone: 'paper',
    captions: {
      Poster: { fa: 'پوستر رویداد CTF: Escapachee Edition v.2', en: 'Event poster, CTF: Escapachee Edition v.2' },
      'ID Card': { fa: 'کارت شناسایی برگزارکنندگان', en: 'Organiser ID card' },
    },
  },
  {
    id: 'rasta',
    folder: 'Rasta',
    title: { fa: 'آموزش با تصویر', en: 'Teaching with pictures' },
    org: {
      fa: 'رستا، برنامه‌ی ترویجی دانشگاه صنعتی شریف',
      en: 'Rasta, an outreach programme of Sharif University of Technology',
    },
    dates: { fa: 'تیر ۱۴۰۰ تا شهریور ۱۴۰۲', en: 'Jul 2021 to Sep 2023' },
    role: { fa: 'طراح گرافیک و منتور', en: 'Graphic designer and mentor' },
    text: {
      fa: 'برای رستا محتوای بصری آموزشی طراحی کردم تا مفهوم‌ها برای دانش‌آموزها ساده‌تر دیده شوند. از سال ۱۴۰۱ منتور همین برنامه هم بودم.',
      en: 'I designed educational visuals for Rasta so that ideas were easier for students to see. From 2022 I was also a mentor on the programme.',
    },
    tone: 'yellow',
  },
  {
    id: 'karsoogh',
    folder: 'Karsoogh',
    title: { fa: 'کارسوق مهرگان', en: 'Karsoogh Mehregan' },
    org: { fa: 'کارسوق مهرگان', en: 'Karsoogh Mehregan' },
    dates: { fa: 'شهریور ۱۳۹۹ تا مرداد ۱۴۰۲', en: 'Sep 2020 to Aug 2023' },
    role: { fa: 'طراح گرافیک', en: 'Graphic designer' },
    text: {
      fa: 'سه سال طراح گرافیک کارسوق مهرگان بودم؛ اولین همکاری طولانی‌ام در طراحی.',
      en: 'Three years as graphic designer for Karsoogh Mehregan, my first long design collaboration.',
    },
    tone: 'paper',
  },
  {
    id: 'aicup',
    folder: 'AICup',
    title: { fa: 'AICup', en: 'AICup' },
    org: { fa: 'مسابقه‌ی هوش مصنوعی AICup', en: 'AICup artificial intelligence competition' },
    dates: { fa: 'فروردین تا آبان ۱۴۰۲', en: 'Apr to Nov 2023' },
    role: { fa: 'طراح گرافیک', en: 'Graphic designer' },
    text: {
      fa: 'طراح گرافیک مسابقه‌ی AICup در دوره‌ی ۱۴۰۲.',
      en: 'Graphic designer for the 2023 edition of the AICup competition.',
    },
    tone: 'blue',
  },
];
