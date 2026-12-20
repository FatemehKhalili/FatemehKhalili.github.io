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
  skills: { group: string; items: string[] }[];
  contactTitle: string;
};

const fa: Academic = {
  title: 'رزومه | فاطمه خلیلی',
  description:
    'رزومه و پژوهش‌های فاطمه خلیلی: هوش مصنوعی در سلامت، پردازش سیگنال‌های زیستی و تحلیل تصاویر پزشکی.',
  nav: { research: 'پژوهش', experience: 'تجربه', projects: 'پروژه‌ها', education: 'تحصیلات' },
  heroTitle: 'از داده تا درمان؛ هوش مصنوعی برای مسئله‌هایی که واقعاً مهم‌اند.',
  heroText:
    'فاطمه خلیلی هستم، مهندس کامپیوتر و علاقه‌مند به هوش مصنوعی و کاربردهای آن، به‌خصوص در حوزه‌ی سلامت.',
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
      text: 'با دکتر مهدی گوروانی در COTAR. بیش از ۴۵ مطالعه را در حوزه‌ی جراحی ارتوپدی مرور و جمع‌بندی کرده‌ام.',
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
      text: 'سامانه‌ای که پست‌های کانال‌های تلگرام را جمع‌آوری می‌کند و به‌صورت خودکار فیلتر و دسته‌بندی می‌کند.',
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
      text: 'طراحی ابزار پوشیدنی با اینترنت اشیا و هوش مصنوعی برای پایش مهارت‌های ارتباط کاربردی در کودکان مبتلا به اوتیسم؛ رتبه‌ی سوم در شاخه‌ی سلامت دیجیتال و هوش مصنوعی.',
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
      text: 'سایت مدیریت ساختار سازمانی و تهیه‌ی خودکار دفترچه‌ی شغلی.',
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
    { when: 'مهر تا آذر ۱۴۰۲', title: 'شرکت در برنامه‌ی ConnecMent', org: 'یادگیری مهندسی فرانت‌اند، JavaScript و TypeScript، کار تیمی و رهبری زیر نظر منتورها' },
  ],
  leadershipTitle: 'فعالیت‌های داوطلبانه‌ی دانشجویی',
  leadership: [
    { when: 'اسفند ۱۴۰۲ تا اردیبهشت ۱۴۰۴', title: 'سرپرست تیم گرافیک', org: 'باشگاه APACHEE، انجمن علمی امنیت کامپیوتر دانشگاه صنعتی اصفهان؛ محتوای بصری و معماهای فنی کارگاه‌ها و دو رویداد CTF x EscapeRoom' },
    { when: 'دی ۱۴۰۲ تا آذر ۱۴۰۳', title: 'عضو اصلی', org: 'شاخه‌ی دانشجویی ACM دانشگاه صنعتی اصفهان؛ برگزاری کارگاه‌های فنی و مسابقه‌های برنامه‌نویسی' },
    { when: 'دی ۱۴۰۱ تا دی ۱۴۰۲', title: 'مسئول مستندسازی', org: 'انجمن علمی مهندسی کامپیوتر (CESSA) دانشگاه صنعتی اصفهان؛ مستندسازی و برگزاری رویدادهای علمی' },
    { when: 'فروردین تا آبان ۱۴۰۲', title: 'طراح گرافیک', org: 'مسابقه‌ی هوش مصنوعی AICup' },
    { when: 'تیر ۱۴۰۰ تا شهریور ۱۴۰۲', title: 'منتور و طراح گرافیک', org: 'رستا، انجمن ترویج علم دانشگاه صنعتی شریف؛ محتوای بصری آموزشی و منتورینگ در کارگاه‌های علوم کامپیوتر' },
    { when: 'شهریور ۱۳۹۹ تا مرداد ۱۴۰۲', title: 'طراح گرافیک', org: 'کارسوق مهرگان' },
  ],
  skillsTitle: 'مهارت‌ها',
  skills: [
    { group: 'برنامه‌نویسی', items: ['Python', 'C', 'C++', 'MATLAB', 'برنامه‌نویسی شیءگرا (OOP)'] },
    { group: 'هوش مصنوعی و سلامت', items: ['پردازش سیگنال‌های زیستی (EEG)'] },
    { group: 'شبکه و زیرساخت', items: ['شبکه‌های کامپیوتری', 'مجازی‌سازی', 'VMware ESXi', 'VMware vCenter', 'Active Directory'] },
    { group: 'توسعه‌ی فرانت‌اند', items: ['HTML', 'CSS', 'JavaScript'] },
    { group: 'طراحی گرافیک', items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'Figma'] },
    { group: 'ابزارهای دیگر', items: ['Git', 'LaTeX'] },
    { group: 'زبان‌ها', items: ['فارسی (زبان مادری)', 'انگلیسی C1، آیلتس آکادمیک ۷٫۵'] },
  ],
  contactTitle: 'برای پژوهش در هوش مصنوعی و سلامت در تماس باشیم.',
};

const en: Academic = {
  title: 'Resume | Fatemeh Khalili',
  description:
    'CV and research of Fatemeh Khalili: AI in healthcare, biomedical signal processing and medical image analysis.',
  nav: { research: 'Research', experience: 'Experience', projects: 'Projects', education: 'Education' },
  heroTitle: 'From data to care: AI for the problems that really matter.',
  heroText:
    'I’m Fatemeh Khalili, a computer engineer interested in artificial intelligence and its applications, especially in healthcare.',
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
      text: 'A system that collects posts from Telegram channels and automatically filters and classifies them.',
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
      text: 'Designed an IoT and AI wearable for monitoring pragmatic communication skills in children with autism; third place in the Digital Health & AI track.',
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
      text: 'A website for managing organisational structure that generates job description handbooks automatically.',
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
    { when: 'Oct to Dec 2023', title: 'Participant, ConnecMent programme', org: 'Learned front-end engineering, JavaScript and TypeScript, teamwork and leadership under mentors’ guidance' },
  ],
  leadershipTitle: 'Student volunteering',
  leadership: [
    { when: 'Mar 2024 to May 2025', title: 'Head of the graphic design team', org: 'APACHEE Club, the computer security student association of Isfahan University of Technology; visuals and technical puzzles for workshops and two CTF x EscapeRoom events' },
    { when: 'Jan to Dec 2024', title: 'Core member', org: 'ACM Student Chapter, Isfahan University of Technology; organised technical workshops and programming contests' },
    { when: 'Jan 2023 to Jan 2024', title: 'Head of Documentation', org: 'CESSA, Isfahan University of Technology; documentation and running science events' },
    { when: 'Apr to Nov 2023', title: 'Graphic designer', org: 'AICup artificial intelligence competition' },
    { when: 'Jul 2021 to Sep 2023', title: 'Mentor and graphic designer', org: 'Rasta, the science outreach association of Sharif University of Technology; educational visuals and mentoring in computer science workshops' },
    { when: 'Sep 2020 to Aug 2023', title: 'Graphic designer', org: 'Karsoogh Mehregan' },
  ],
  skillsTitle: 'Skills',
  skills: [
    { group: 'Programming', items: ['Python', 'C', 'C++', 'MATLAB', 'Object-oriented programming (OOP)'] },
    { group: 'AI and health', items: ['Biomedical signal processing (EEG)'] },
    { group: 'Networking and infrastructure', items: ['Computer networking', 'Virtualisation', 'VMware ESXi', 'VMware vCenter', 'Active Directory'] },
    { group: 'Front-end development', items: ['HTML', 'CSS', 'JavaScript'] },
    { group: 'Graphic design', items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'Figma'] },
    { group: 'Other tools', items: ['Git', 'LaTeX'] },
    { group: 'Languages', items: ['Persian (native)', 'English C1, IELTS Academic 7.5'] },
  ],
  contactTitle: 'Get in touch about research in AI for health.',
};

export const academic: Record<Lang, Academic> = { fa, en };
