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
  tone: 'paper' | 'yellow' | 'blue' | 'black' | 'terminal' | 'kraft' | 'scout';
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
    tone: 'terminal',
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
      fa: 'پوستر و کارت‌های شناسایی تیم برگزاری مسابقه‌ی برنامه‌نویسی ACM Local 2024 در دانشگاه صنعتی اصفهان. مکعبی که حروف ACM روی سه وجهش نقش بسته و رنگ‌هایش از سه رنگ اصلی ACM الهام گرفته، شخصیت اصلی هویت این دوره است.',
      en: 'Poster and team ID cards for the ACM Local 2024 programming contest at Isfahan University of Technology. A cube with the letters ACM on its three faces, coloured after ACM’s three main colours, carries the identity of this edition.',
    },
    tone: 'black',
    captions: {
      Poster: { fa: 'پوستر ACM Local 2024', en: 'ACM Local 2024 poster' },
      'ID Card': { fa: 'کارت شناسایی تیم برگزاری', en: 'Organising team ID card' },
    },
  },
  {
    id: 'eligma',
    folder: 'Eligma',
    title: { fa: 'Eligma', en: 'Eligma' },
    org: { fa: 'مسابقه‌ی کدنویسی مبهم Eligma، دانشگاه صنعتی اصفهان', en: 'Eligma obfuscated-code contest, Isfahan University of Technology' },
    role: { fa: 'طراح گرافیک', en: 'Graphic designer' },
    lede: { fa: 'یک ماشین تحریر قدیمی، روی دیواری از کدهای درهم.', en: 'An old typewriter on a wall of tangled code.' },
    text: {
      fa: 'پوستر و کارت شناسایی تیم برگزاری مسابقه‌ی کدنویسی مبهم Eligma.',
      en: 'Poster and staff ID card for Eligma, an obfuscated-code programming contest.',
    },
    tone: 'kraft',
    captions: {
      'A4 - 2': { fa: 'پوستر مسابقه‌ی Eligma', en: 'Eligma contest poster' },
      'Staff - 0': { fa: 'کارت شناسایی تیم برگزاری', en: 'Staff ID card' },
    },
  },
  {
    id: 'posters',
    folder: 'Posters',
    title: { fa: 'پوستر رویدادها', en: 'Event posters' },
    org: {
      fa: 'کارگاه‌ها، ارائه‌ها و رویدادهای دانشجویی در دانشگاه صنعتی اصفهان',
      en: 'Workshops, talks and student events at Isfahan University of Technology',
    },
    role: { fa: 'طراح گرافیک', en: 'Graphic designer' },
    text: {
      fa: 'هر رویداد یک زبان تصویری جدا: از نئون روی دیوار آجری برای سلسله ارائه‌های علمی تا پنجره‌ی نرم‌افزار برای یک مسابقه‌ی صنعتی.',
      en: 'Each event gets its own visual language: neon on a brick wall for a talk series, a software window for an industry challenge.',
    },
    tone: 'paper',
    order: ['2026-12-19 23.54.51', 'IMG_20261220_003755_088', '2026-12-19 23.53.59', 'IMG_20261220_003739_281', '2026-12-19 23.54.19', '2026-12-19 23.54.42', 'A4 - 2', '2026-12-19 23.55.04', '2026-12-19 23.54.27'],
    captions: {
      '2026-12-19 23.53.59': { fa: 'دوره‌ی آموزش مقدماتی اندروید با کاتلین', en: 'Intro course: Android with Kotlin' },
      '2026-12-19 23.54.19': { fa: 'کارگاه آموزش CI/CD', en: 'CI/CD workshop' },
      '2026-12-19 23.54.27': { fa: 'سلسله ارائه‌های علمی', en: 'Science talk series' },
      '2026-12-19 23.54.42': { fa: 'گفت‌وگو: دانشجوی کامپیوتر بودن یعنی چی؟', en: 'Talk: What does it mean to be a CS student?' },
      '2026-12-19 23.54.51': { fa: 'باس (بازار ساینو)، چالش Qt و QML', en: 'BAAS (Sino Bazaar), a Qt/QML challenge' },
      '2026-12-19 23.55.04': { fa: 'i.4 Lab Arena، مسابقه‌ی بازی', en: 'i.4 Lab Arena, a gaming tournament' },
      'A4 - 2': { fa: 'پوستر انتخابات انجمن', en: 'Student association election poster' },
      IMG_20261220_003755_088: { fa: 'دوره‌ی آموزش یادگیری عمیق', en: 'Deep learning crash course' },
      IMG_20261220_003739_281: { fa: 'تک‌استک، شاخه‌ی DevOps', en: 'TechStack: DevOps track' },
    },
  },
  {
    id: 'scout',
    folder: 'Scout',
    title: { fa: 'Scout', en: 'Scout' },
    org: { fa: 'سفارش یک مدرسه', en: 'Commissioned by a school' },
    role: { fa: 'طراحی رابط کاربری', en: 'UI design' },
    text: {
      fa: 'رابط یک اپ موبایل فارسی برای یک مدرسه، برای مدیریت تیم‌ها و اعضا: ورود، صفحه‌ی اصلی، ساخت تیم و نمودار حضور و غیاب.',
      en: 'The interface of a Persian mobile app for a school, for managing teams and members: sign-in, home screen, team creation and an attendance chart.',
    },
    tone: 'scout',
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
    id: 'shoofer',
    folder: 'Shoofer',
    title: { fa: 'Shoofeer', en: 'Shoofeer' },
    org: { fa: 'سفارش یک تعمیرگاه خودرو', en: 'Commissioned by a car repair shop' },
    role: { fa: 'طراحی رابط کاربری', en: 'UI design' },
    text: {
      fa: 'رابط اپی که برای یک تعمیرگاه خودرو طراحی کردم: ثبت خودرو با پلاک ایرانی، پیگیری سرویس‌های دوره‌ای و مدیریت سوخت، در یک تم تیره با سبز روشن.',
      en: 'An app I designed for a car repair shop: register a car with its Iranian plate, track periodic services and manage fuel, in a dark theme with bright green.',
    },
    tone: 'paper',
    layout: 'phones',
    order: ['intro', 'Auth Confirm', 'Main', 'V Form', 'Vehicles'],
    captions: {
      intro: { fa: 'صفحه‌ی شروع', en: 'Splash screen' },
      'Auth Confirm': { fa: 'تأیید کد ورود', en: 'Sign-in code' },
      Main: { fa: 'خدمات', en: 'Services' },
      'V Form': { fa: 'اطلاعات وسیله‌ی نقلیه', en: 'Vehicle details' },
      Vehicles: { fa: 'سرویس دوره‌ای', en: 'Periodic service' },
    },
  },
  {
    id: 'rasta',
    folder: 'Rasta',
    title: { fa: 'رستا', en: 'Rasta' },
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
