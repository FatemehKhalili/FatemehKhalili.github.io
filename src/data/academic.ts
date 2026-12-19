import type { Lang } from './site';

type Item = { when: string; title: string; org?: string; text?: string; link?: { label: string; href: string } };

type Academic = {
  title: string;
  description: string;
  nav: { research: string; experience: string; projects: string; education: string };
  heroTitle: string;
  heroText: string;
  cv: string;
  nowLabel: string;
  now: string;
  focus: { title: string; text: string; icon: 'signal' | 'image' | 'heart' }[];
  researchTitle: string;
  research: (Item & { tag: string; cite?: string; art: 'eeg' | 'grid' })[];
  experienceTitle: string;
  experience: Item[];
  projectsTitle: string;
  projects: { big: string; accent: boolean; title: string; text: string }[];
  educationTitle: string;
  education: Item[];
  trainingTitle: string;
  training: Item[];
  leadershipTitle: string;
  leadership: Item[];
  skillsTitle: string;
  skills: string[];
  contactTitle: string;
};

const fa: Academic = {
  title: 'آکادمیک و حرفه‌ای | فاطمه خلیلی',
  description:
    'رزومه و پژوهش‌های فاطمه خلیلی: هوش مصنوعی در سلامت، پردازش سیگنال‌های زیستی و تحلیل تصاویر پزشکی.',
  nav: { research: 'پژوهش', experience: 'تجربه', projects: 'پروژه‌ها', education: 'تحصیلات' },
  heroTitle: 'به ماشین‌ها یاد می‌دهم سیگنال‌های بدن را بخوانند.',
  heroText:
    'فاطمه‌ام، مهندس کامپیوتر. روی هوش مصنوعی در سلامت کار می‌کنم: پردازش سیگنال‌های زیستی و تحلیل تصاویر پزشکی.',
  cv: 'دانلود رزومه (PDF)',
  nowLabel: 'این روزها',
  now: 'مقاله‌ی مروری: هوش مصنوعی در برنامه‌ریزی پیش از جراحی ارتوپدی',
  focus: [
    { icon: 'signal', title: 'سیگنال‌های زیستی', text: 'پیش‌پردازش EEG و استخراج ویژگی برای حالت‌های شناختی' },
    { icon: 'image', title: 'تحلیل تصاویر پزشکی', text: 'بینایی ماشین برای تشخیص و برنامه‌ریزی درمان' },
    { icon: 'heart', title: 'هوش مصنوعی در سلامت', text: 'از ابزارهای پوشیدنی تا برنامه‌ریزی پیش از جراحی' },
  ],
  researchTitle: 'پژوهش',
  research: [
    {
      art: 'grid',
      tag: 'مقاله‌ی مروری، از مهر ۱۴۰۵',
      when: '۱۴۰۵',
      title: 'هوش مصنوعی در برنامه‌ریزی پیش از جراحی ارتوپدی',
      text: 'با دکتر مهدی گورانی در COTAR. بیش از ۴۵ مطالعه را در حوزه‌ی جراحی ارتوپدی مرور و جمع‌بندی کرده‌ام.',
      cite: 'Khalili F, Gouravani M. Applications of Artificial Intelligence in Preoperative Planning for Orthopaedic Surgery: A Narrative Review. Manuscript in preparation.',
    },
    {
      art: 'eeg',
      tag: 'پروژه‌ی کارشناسی، ۱۴۰۴، نمره‌ی ۱۹٫۵ از ۲۰',
      when: '۱۴۰۴',
      title: 'تحلیل سیگنال EEG در پاسخ به موسیقی',
      text: 'زنجیره‌ای در پایتون برای پیش‌پردازش EEG و استخراج ویژگی، برای بررسی حالت‌های شناختی هنگام شنیدن موسیقی. با راهنمایی دکتر زینب ملکی و دکتر فرزانه شایق، دانشگاه صنعتی اصفهان.',
      link: { label: 'دیدن کد در گیت‌هاب', href: 'https://github.com/FatemehKhalili/EEG-Signal-Analysis-in-Response-to-Music' },
    },
  ],
  experienceTitle: 'تجربه',
  experience: [
    {
      when: 'از آذر ۱۴۰۵',
      title: 'توسعه‌دهنده‌ی آزاد، پایش کانال‌های تلگرام',
      text: 'ساخت زنجیره‌ای برای جمع‌آوری و فیلتر پست‌ها با دقت ۸۴٫۵٪ در فیلتر؛ دقت دسته‌بندی از ۵۳٪ به ۷۷٪ رسید.',
    },
    {
      when: '۱۴۰۱ تا ۱۴۰۴',
      title: 'دستیار آموزشی',
      org: 'دانشگاه صنعتی اصفهان',
      text: 'جبر خطی کاربردی، طراحی الگوریتم، آزمایشگاه شبکه‌های کامپیوتری، آزمایشگاه پایگاه داده، مبانی برنامه‌نویسی.',
    },
    {
      when: 'تیر ۱۴۰۳ تا فروردین ۱۴۰۴',
      title: 'کارآموز شبکه',
      org: 'شرکت پیام‌پرداز، اصفهان',
      text: 'کار با سرورهای سازمانی و RAID و مجازی‌سازی با VMware vCenter.',
    },
  ],
  projectsTitle: 'پروژه‌ها و افتخارات',
  projects: [
    {
      big: 'سوم',
      accent: true,
      title: 'PragmaBand، هکاتون میان‌رشته‌ای MEDIS، ۱۴۰۴',
      text: 'ابزار پوشیدنی با اینترنت اشیا و هوش مصنوعی برای پایش مهارت‌های ارتباط کاربردی در کودکان مبتلا به اوتیسم؛ رتبه‌ی سوم در شاخه‌ی سلامت دیجیتال و هوش مصنوعی.',
    },
    {
      big: 'سوم',
      accent: true,
      title: 'مسابقه‌ی امنیت سایبری Bits CTF',
      text: 'رتبه‌ی سوم در مسابقه‌ی پنج‌ساعته‌ی فتح پرچم.',
    },
    {
      big: '۱۴۰۵',
      accent: false,
      title: 'پلتفرم ساختار',
      text: 'مدیریت ساختار سازمانی، جایگاه‌ها، شایستگی‌ها و دسترسی مبتنی بر نقش.',
    },
    {
      big: '۷٫۵',
      accent: false,
      title: 'آیلتس آکادمیک، ۱۴۰۵',
      text: 'نمره‌ی کلی ۷٫۵',
    },
  ],
  educationTitle: 'تحصیلات',
  education: [
    {
      when: '۱۴۰۰ تا ۱۴۰۴',
      title: 'کارشناسی مهندسی کامپیوتر',
      org: 'دانشگاه صنعتی اصفهان',
      text: 'نمره‌ی پروژه‌ی کارشناسی: ۱۹٫۵ از ۲۰',
    },
  ],
  trainingTitle: 'دوره‌ها',
  training: [
    { when: 'در حال گذراندن', title: 'Machine Learning Specialization', org: 'Andrew Ng، Coursera' },
    { when: 'مهر تا آذر ۱۴۰۲', title: 'منتورشیپ مهندسی فرانت‌اند', org: 'ConnecMent' },
  ],
  leadershipTitle: 'فعالیت‌های دانشجویی',
  leadership: [
    { when: '۱۴۰۳', title: 'عضو اصلی', org: 'شاخه‌ی دانشجویی ACM، دانشگاه صنعتی اصفهان' },
    { when: '۱۴۰۱ تا ۱۴۰۲', title: 'مسئول مستندسازی', org: 'انجمن علمی مهندسی کامپیوتر (CESSA)، دانشگاه صنعتی اصفهان' },
  ],
  skillsTitle: 'مهارت‌ها',
  skills: ['Python', 'MATLAB', 'C / C++', 'شبکه‌های کامپیوتری', 'VMware vCenter', 'HTML، CSS، JavaScript', 'Git', 'LaTeX', 'Figma', 'Photoshop، Illustrator', 'انگلیسی، آیلتس ۷٫۵'],
  contactTitle: 'برای پژوهش در هوش مصنوعی و سلامت در تماس باشیم.',
};

const en: Academic = {
  title: 'Academic & Professional | Fatemeh Khalili',
  description:
    'CV and research of Fatemeh Khalili: AI in healthcare, biomedical signal processing and medical image analysis.',
  nav: { research: 'Research', experience: 'Experience', projects: 'Projects', education: 'Education' },
  heroTitle: 'Teaching machines to read the body’s signals.',
  heroText:
    'I’m Fatemeh, a computer engineer working on AI in healthcare: biomedical signal processing and medical image analysis.',
  cv: 'Download CV (PDF)',
  nowLabel: 'Now',
  now: 'Narrative review: AI in orthopaedic preoperative planning',
  focus: [
    { icon: 'signal', title: 'Biomedical signals', text: 'EEG preprocessing and features for cognitive states' },
    { icon: 'image', title: 'Medical image analysis', text: 'Computer vision for diagnosis and treatment planning' },
    { icon: 'heart', title: 'AI in healthcare', text: 'From wearables to preoperative planning' },
  ],
  researchTitle: 'Research',
  research: [
    {
      art: 'grid',
      tag: 'Narrative review, Oct 2026 to now',
      when: '2026',
      title: 'AI in orthopaedic preoperative planning',
      text: 'With Dr. Mahdi Gouravani at COTAR. Reviewed and synthesised more than 45 studies on AI in orthopaedic surgery planning.',
      cite: 'Khalili F, Gouravani M. Applications of Artificial Intelligence in Preoperative Planning for Orthopaedic Surgery: A Narrative Review. Manuscript in preparation.',
    },
    {
      art: 'eeg',
      tag: 'B.Sc. project, 2025, graded 19.5 / 20',
      when: '2025',
      title: 'EEG signal analysis in response to music',
      text: 'A Python pipeline for EEG preprocessing and feature extraction to study cognitive states while listening to music. Supervised by Dr. Zeinab Maleki and Dr. Farzaneh Shayegh, Isfahan University of Technology.',
      link: { label: 'View the code on GitHub', href: 'https://github.com/FatemehKhalili/EEG-Signal-Analysis-in-Response-to-Music' },
    },
  ],
  experienceTitle: 'Experience',
  experience: [
    {
      when: 'Dec 2026 to now',
      title: 'Freelance developer, Telegram channel monitoring',
      text: 'Built a pipeline that collects and filters posts, with 84.5% filtering accuracy; raised classification accuracy from 53% to 77%.',
    },
    {
      when: '2022 to 2026',
      title: 'Teaching assistant',
      org: 'Isfahan University of Technology',
      text: 'Applied Linear Algebra, Algorithm Design, Computer Networks Lab, Database Lab, Fundamentals of Programming.',
    },
    {
      when: 'Jul 2024 to Apr 2025',
      title: 'Network intern',
      org: 'Payam Pardaz Co., Isfahan',
      text: 'Worked with enterprise servers and RAID, and virtualisation with VMware vCenter.',
    },
  ],
  projectsTitle: 'Projects and honours',
  projects: [
    {
      big: '3rd',
      accent: true,
      title: 'PragmaBand, MEDIS Interdisciplinary Hackathon, 2025',
      text: 'An IoT and AI wearable for monitoring pragmatic communication skills in children with autism. Third place in the Digital Health & AI track.',
    },
    {
      big: '3rd',
      accent: true,
      title: 'Bits CTF, 2022',
      text: 'Third place in a five-hour cybersecurity capture-the-flag competition.',
    },
    {
      big: '2026',
      accent: false,
      title: 'Sakhtar platform',
      text: 'Managing organisational structure, positions, competencies and role-based access.',
    },
    {
      big: '7.5',
      accent: false,
      title: 'IELTS Academic, 2026',
      text: 'Overall band 7.5',
    },
  ],
  educationTitle: 'Education',
  education: [
    {
      when: '2021 to 2026',
      title: 'B.Sc. Computer Engineering',
      org: 'Isfahan University of Technology',
      text: 'B.Sc. project graded 19.5 / 20',
    },
  ],
  trainingTitle: 'Training',
  training: [
    { when: 'In progress', title: 'Machine Learning Specialization', org: 'Andrew Ng, Coursera' },
    { when: 'Oct to Dec 2023', title: 'Front-end engineering mentorship', org: 'ConnecMent' },
  ],
  leadershipTitle: 'Student leadership',
  leadership: [
    { when: '2024', title: 'Core member', org: 'ACM Student Chapter, Isfahan University of Technology' },
    { when: '2023 to 2024', title: 'Head of Documentation', org: 'CESSA, Isfahan University of Technology' },
  ],
  skillsTitle: 'Skills',
  skills: ['Python', 'MATLAB', 'C / C++', 'Computer networks', 'VMware vCenter', 'HTML, CSS, JavaScript', 'Git', 'LaTeX', 'Figma', 'Photoshop, Illustrator', 'English, IELTS 7.5'],
  contactTitle: 'Get in touch about research in AI for health.',
};

export const academic: Record<Lang, Academic> = { fa, en };
