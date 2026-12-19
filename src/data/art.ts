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
  dates?: Bi;
  role: Bi;
  layout?: 'phones'; // equal columns for app screens
  order?: string[]; // filenames (without extension) to show first, in this order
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
    id: 'acm',
    folder: 'ACM',
    title: { fa: 'ACM Local 2024', en: 'ACM Local 2024' },
    org: {
      fa: 'شاخه‌ی دانشجویی ACM دانشگاه صنعتی اصفهان',
      en: 'ACM Student Chapter, Isfahan University of Technology',
    },
    dates: { fa: 'اسفند ۱۴۰۲', en: 'Mar 2024' },
    role: { fa: 'طراح گرافیک', en: 'Graphic designer' },
    text: {
      fa: 'پوستر و کارت‌های شناسایی تیم برگزاری مسابقه‌ی برنامه‌نویسی ACM Local 2024 در دانشگاه صنعتی اصفهان. مکعب سه‌رنگ U، A و M شخصیت اصلی هویت این دوره است.',
      en: 'Poster and team ID cards for the ACM Local 2024 programming contest at Isfahan University of Technology. A three-colour cube spelling U, A and M carries the identity of this edition.',
    },
    tone: 'black',
    captions: {
      Poster: { fa: 'پوستر ACM Local 2024', en: 'ACM Local 2024 poster' },
      'ID Card': { fa: 'کارت شناسایی تیم برگزاری', en: 'Organising team ID card' },
    },
  },
  {
    id: 'scout',
    folder: 'Scout',
    title: { fa: 'Scout', en: 'Scout' },
    org: { fa: 'طراحی رابط کاربری اپلیکیشن موبایل', en: 'Mobile app interface design' },
    role: { fa: 'طراحی رابط کاربری', en: 'UI design' },
    text: {
      fa: 'رابط یک اپ موبایل فارسی برای مدیریت تیم‌ها و اعضا: ورود، صفحه‌ی اصلی، ساخت تیم و نمودار حضور و غیاب.',
      en: 'The interface of a Persian mobile app for managing teams and members: sign-in, home screen, team creation and an attendance chart.',
    },
    tone: 'yellow',
    layout: 'phones',
    order: ['login', 'HR Main', 'HR - New Team', 'Leader - Attendance Stats'],
    captions: {
      login: { fa: 'ورود', en: 'Sign-in' },
      'HR Main': { fa: 'صفحه‌ی اصلی', en: 'Home screen' },
      'HR - New Team': { fa: 'ساخت تیم جدید', en: 'New team' },
      'Leader - Attendance Stats': { fa: 'نمودار حضور تیم', en: 'Team attendance chart' },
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
    tone: 'paper',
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
    tone: 'yellow',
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
