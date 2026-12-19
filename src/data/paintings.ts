// Hand and digital paintings. Pictures live in /Portfolio/Paintings/<Medium>/.
// - `media`: the label shown for each medium folder.
// - `featured`: files (name without extension) shown before "Show all", in this order.
// - `alt`: a short description of each picture for screen readers and search.
import type { Bi } from './art';

export const media: Record<string, Bi> = {
  Acrylics: { fa: 'اکریلیک', en: 'Acrylic' },
  Colorpencil: { fa: 'مداد رنگی', en: 'Coloured pencil' },
  Digital: { fa: 'دیجیتال', en: 'Digital' },
  Pen: { fa: 'خودکار', en: 'Pen' },
  Pencil: { fa: 'مداد', en: 'Pencil' },
  Watercolor: { fa: 'آبرنگ', en: 'Watercolour' },
};

// Order of the "All" view, row by row (right to left in Persian), as Fatima set it. The first 12 show before "Show all".
export const quality = [
  'IMG_20261220_002019_395', // woman in a fur coat
  'IMG_20261220_003449_151', // boy with a water cube
  'IMG_20261220_001624_401', // astronaut helmet full of flowers
  'IMG_20261220_002814_244', // night balcony
  'IMG_20261220_002653_329', // magnolia face
  'IMG_20261220_002907_768', // woman in a red dress on kraft
  'IMG_20261220_001550_619', // girl kissing a rabbit
  'IMG_20261220_010426_511', // birds and flowers
  'IMG_20261220_002039_820', // wolf
  'IMG_20261220_003357_594', // bear with a yellow umbrella
  'IMG_20261220_002435_500', // man in a hat
  'IMG_20261220_001917_828', // hair with pomegranates
  'IMG_20261220_002954_206', // flower face on kraft
  'IMG_20261220_001647_908', // eye
  'IMG_20261220_003108_117', // blue butterfly
  'IMG_20261220_002834_856', // woman on a chair
  'IMG_20261220_003818_611', // the great wave
  'IMG_20261220_002550_458', // girl with a bob
  'IMG_20261220_001724_594', // black butterfly
  'IMG_20261220_001829_618', // braided orange plait
  'IMG_20261220_002302_107', // sloth
  'IMG_20261220_002549_675', // Christmas gnome
  'IMG_20261220_002743_949', // butterfly on black
  'IMG_20261220_002603_767', // girl with a sandwich
  'IMG_20261220_002201_033', // pink panther
  'IMG_20261220_003020_705', // angel on a stool
];
export const featured = quality.slice(0, 12);

// Order inside one medium, used when that medium's filter is picked.
export const mediumOrder: Record<string, string[]> = {
  Digital: [
    'IMG_20261220_002814_244', // night balcony
    'IMG_20261220_002201_033', // pink panther
    'IMG_20261220_002834_856', // woman on a chair
    'IMG_20261220_002603_767', // girl with a sandwich
  ],
  Colorpencil: [
    'IMG_20261220_002019_395',
    'IMG_20261220_003449_151',
    'IMG_20261220_003357_594',
    'IMG_20261220_001624_401',
    'IMG_20261220_001724_594',
    'IMG_20261220_002907_768',
    'IMG_20261220_002435_500',
    'IMG_20261220_003818_611',
    'IMG_20261220_001917_828',
    'IMG_20261220_001829_618',
    'IMG_20261220_002302_107',
  ],
};

export const alt: Record<string, Bi> = {
  IMG_20261220_001550_619: { fa: 'دختر بچه‌ای که خرگوشی را می‌بوسد', en: 'A little girl kissing a rabbit' },
  IMG_20261220_010426_511: { fa: 'پرنده‌ها و گل‌های رنگارنگ', en: 'Colourful birds among flowers' },
  IMG_20261220_001624_401: { fa: 'کلاه فضانوردی پر از گل', en: 'An astronaut helmet full of flowers' },
  IMG_20261220_001724_594: { fa: 'پروانه‌ی سیاه با بال‌های رنگی', en: 'A black butterfly with coloured wings' },
  IMG_20261220_001829_618: { fa: 'چهره‌ی دختری با موهای بافته‌ی نارنجی', en: 'A girl with a braided orange plait' },
  IMG_20261220_001917_828: { fa: 'دختری با موهای بلند سیاه و انار', en: 'A girl with long black hair and pomegranates' },
  IMG_20261220_002019_395: { fa: 'چهره‌ی زنی با پالتوی خز', en: 'A portrait of a woman in a fur coat' },
  IMG_20261220_002302_107: { fa: 'تنبلی خندان روی کاغذ خط‌دار', en: 'A grinning sloth on lined paper' },
  IMG_20261220_002435_500: { fa: 'مردی با کت و کلاه نارنجی', en: 'A man in an orange suit and hat' },
  IMG_20261220_002907_768: { fa: 'زنی با لباس قرمز روی کاغذ کرافت', en: 'A woman in a red dress on kraft paper' },
  IMG_20261220_003357_594: { fa: 'خرسی با چتر زرد زیر باران', en: 'A bear with a yellow umbrella in the rain' },
  IMG_20261220_003449_151: { fa: 'پسری که سرش در مکعبی از آب است', en: 'A boy with his head inside a cube of water' },
  IMG_20261220_003818_611: { fa: 'موج بزرگ با قایق‌ها', en: 'The great wave with boats' },
  IMG_20261220_002201_033: { fa: 'پلنگ صورتی', en: 'A pink panther' },
  IMG_20261220_002603_767: { fa: 'دختری با ساندویچ و یک هیولای قرمز', en: 'A girl with a sandwich and a red monster' },
  IMG_20261220_002814_244: { fa: 'کسی که شب روی بالکن زیر ماه و ستاره‌ها نشسته', en: 'Someone sitting on a balcony at night under the moon and stars' },
  IMG_20261220_002834_856: { fa: 'زنی روی صندلی در فضای آبی', en: 'A woman on a chair in a blue space' },
  IMG_20261220_003108_117: { fa: 'پروانه‌ی آبی', en: 'A blue butterfly' },
  IMG_20261220_001647_908: { fa: 'چشم', en: 'An eye' },
  IMG_20261220_002039_820: { fa: 'گرگ', en: 'A wolf' },
  IMG_20261220_002549_675: { fa: 'کوتوله‌ی کریسمس در دفترچه‌ی کرافت', en: 'A Christmas gnome in a kraft sketchbook' },
  IMG_20261220_002550_458: { fa: 'دختری با موی کوتاه در دفترچه‌ی کرافت', en: 'A girl with a bob haircut in a kraft sketchbook' },
  IMG_20261220_002954_206: { fa: 'چهره‌ی زنی میان گل‌ها', en: 'A woman’s face among flowers' },
  IMG_20261220_003020_705: { fa: 'فرشته‌ای نشسته روی چهارپایه', en: 'An angel sitting on a stool' },
  IMG_20261220_002653_329: { fa: 'زنی با گل ماگنولیا روی چشم‌ها', en: 'A woman with magnolias over her eyes' },
  IMG_20261220_002743_949: { fa: 'پروانه روی زمینه‌ی سیاه', en: 'A butterfly on black' },
};
