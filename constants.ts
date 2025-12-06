
import { JobPost, Category, QuickLink } from './types';

// Base mock data
const baseJobs: JobPost[] = [
    {
      id: '1',
      title: 'مباراة توظيف 50 متصرف من الدرجة الثانية',
      organization: 'وزارة العدل',
      logoUrl: 'https://picsum.photos/seed/justice/100/100',
      publishDate: '2023-10-25',
      deadline: '2023-11-15',
      category: 'الوظيفة العمومية',
      location: 'الرباط',
      isNew: true,
      description: 'تعلن وزارة العدل عن تنظيم مباراة لتوظيف 50 متصرف من الدرجة الثانية، تفتح المباراة في وجه الحاصلين على دبلوم الدراسات العليا المعمقة...',
      link: '#',
      details: `
        تعلن وزارة العدل أنها ستنظم يوم الأحد 15 دجنبر 2023 مباراة لتوظيف 50 متصرفاً من الدرجة الثانية (السلم 11).
        تخصص المناصب المتبارى بشأنها حسب التخصصات المطلوبة في الجدول أسفله.
        تجرى المباراة بالمراكز التالية: الرباط، الدار البيضاء، فاس، مراكش، أكادير، طنجة، وجدة، العيون.
      `,
      requirements: [
        'أن يكون المترشح من جنسية مغربية.',
        'أن يبلغ من العمر 18 سنة على الأقل و45 سنة على الأكثر في فاتح يناير من السنة الجارية.',
        'أن يكون حاصلاً على دبلوم الدراسات العليا المعمقة أو المتخصصة أو الماستر أو الماستر المتخصص.',
        'التخصصات المطلوبة: القانون الخاص، العلوم الإدارية، التدبير المالي.',
      ],
      attachments: ['إعلان المباراة (PDF)', 'قرار وزير العدل', 'رابط التسجيل القبلي']
    },
    {
      id: '2',
      title: 'إعلان عن مباريات ولوج سلك التلاميذ الضباط',
      organization: 'القوات المسلحة الملكية',
      logoUrl: 'https://picsum.photos/seed/army/100/100',
      publishDate: '2023-10-24',
      deadline: '2023-11-10',
      category: 'وظائف عسكرية',
      location: 'مختلف المدن',
      isNew: true,
      description: 'تنظم القوات المسلحة الملكية مباراة لولوج سلك التلاميذ الضباط لسنة 2024، لفائدة الشباب المغاربة الحاصلين على شهادة البكالوريا...',
      link: '#',
      details: `
        تنظم القوات المسلحة الملكية مباراة لفائدة الشباب المغاربة الذكور والإناث الراغبين في الانخراط في سلك الضباط.
        يستمر التكوين لمدة 4 سنوات، يحصل بعدها التلميذ الضابط على رتبة ملازم (Lieutenant).
      `,
      requirements: [
        'الحالة العائلية: عازب.',
        'بدون سوابق عدلية.',
        'السن: ما بين 18 و 20 سنة.',
        'القامة: 1.70 متر على الأقل للذكور و 1.60 للإناث.',
        'حاصل على البكالوريا لسنة 2023 بميزة مستحسن على الأقل.'
      ],
      attachments: ['استمارة التسجيل', 'دليل المترشح']
    },
    {
      id: '3',
      title: 'توظيف 200 أستاذ التعليم العالي مساعد',
      organization: 'وزارة التعليم العالي',
      logoUrl: 'https://picsum.photos/seed/edu/100/100',
      publishDate: '2023-10-22',
      deadline: '2023-11-20',
      category: 'التعليم',
      location: 'الدار البيضاء',
      isNew: false,
      description: 'تعلن الجامعات المغربية عن فتح باب الترشيح لمناصب أساتذة التعليم العالي مساعدين في وجه الدكاترة الموظفين وغير الموظفين...',
      link: '#',
      details: 'تفاصيل المباراة...',
      requirements: ['شهادة الدكتوراه'],
      attachments: []
    },
    {
      id: '4',
      title: 'حملة توظيف واسعة: مطلوب مهندسين وتقنيين',
      organization: 'OCP Group',
      logoUrl: 'https://picsum.photos/seed/ocp/100/100',
      publishDate: '2023-10-20',
      deadline: '2023-10-30',
      category: 'المؤسسات العمومية',
      location: 'خريبكة',
      isNew: false,
      description: 'يعلن المجمع الشريف للفوسفاط عن حملة توظيف تهم عدة تخصصات هندسية وتقنية، وذلك لتعزيز فرقه الصناعية...',
      link: '#',
      details: 'تفاصيل الحملة...',
      requirements: ['دبلوم هندسة أو تقني متخصص'],
      attachments: []
    },
    {
      id: '5',
      title: 'مباراة ولوج المعاهد العليا للمهن التمريضية',
      organization: 'وزارة الصحة',
      logoUrl: 'https://picsum.photos/seed/health/100/100',
      publishDate: '2023-10-18',
      deadline: '2023-11-05',
      category: 'مباريات',
      location: 'وطني',
      isNew: false,
      description: 'إعلان عن افتتاح التسجيل في المعاهد العليا للمهن التمريضية وتقنيات الصحة ISPITS برسم الموسم الدراسي المقبل...',
      link: '#',
      details: 'تفاصيل الولوج...',
      requirements: ['بكالوريا علمية'],
      attachments: []
    },
    {
        id: '6',
        title: 'توظيف تقنيين متخصصين في المعلوميات',
        organization: 'CNSS',
        logoUrl: 'https://picsum.photos/seed/cnss/100/100',
        publishDate: '2023-10-15',
        deadline: '2023-10-30',
        category: 'المؤسسات العمومية',
        location: 'الدار البيضاء',
        isNew: false,
        description: 'الصندوق الوطني للضمان الاجتماعي يعلن عن مباراة لتوظيف 30 تقني متخصص في تطوير البرمجيات والشبكات.',
        link: '#',
    },
    {
        id: '7',
        title: 'مباراة توظيف 100 عون سلطة',
        organization: 'وزارة الداخلية',
        logoUrl: 'https://picsum.photos/seed/interior/100/100',
        publishDate: '2023-10-12',
        deadline: '2023-10-25',
        category: 'الوظيفة العمومية',
        location: 'مختلف العمالات',
        isNew: false,
        description: 'وزارة الداخلية تفتح باب الترشيح لتوظيف أعوان سلطة من الدرجة الرابعة بالمجال القروي والحضري.',
        link: '#',
    },
    {
        id: '8',
        title: 'فرص عمل في مركز النداء (لغة فرنسية)',
        organization: 'Total Call',
        logoUrl: 'https://picsum.photos/seed/callcenter/100/100',
        publishDate: '2023-10-10',
        deadline: 'مفتوح',
        category: 'القطاع الخاص',
        location: 'الدار البيضاء',
        isNew: false,
        description: 'مركز نداء رائد يبحث عن شباب يتقنون اللغة الفرنسية للعمل في خدمة الزبائن براتب قارة ومحفزات.',
        link: '#',
    },
    {
        id: '9',
        title: 'مباراة توظيف مهندسي دولة (Genie Civil)',
        organization: 'وزارة التجهيز والماء',
        logoUrl: 'https://picsum.photos/seed/water/100/100',
        publishDate: '2023-10-09',
        deadline: '2023-10-30',
        category: 'الوظيفة العمومية',
        location: 'الرباط',
        isNew: false,
        description: 'تعلن وزارة التجهيز والماء عن إجراء مباراة لتوظيف 20 مهندس دولة من الدرجة الأولى تخصص الهندسة المدنية.',
        link: '#',
    },
    {
        id: '10',
        title: 'recrutement de 15 Commerciaux',
        organization: 'Attijariwafa Bank',
        logoUrl: 'https://picsum.photos/seed/bank/100/100',
        publishDate: '2023-10-08',
        deadline: '2023-10-20',
        category: 'القطاع الخاص',
        location: 'Tout le Maroc',
        isNew: false,
        description: 'Attijariwafa Bank recrute des commerciaux pour renforcer son réseau d\'agences.',
        link: '#',
    },
    {
        id: '11',
        title: 'مباراة توظيف محررين قضائيين',
        organization: 'وزارة العدل',
        logoUrl: 'https://picsum.photos/seed/justice/100/100',
        publishDate: '2023-10-05',
        deadline: '2023-10-25',
        category: 'الوظيفة العمومية',
        location: 'الرباط',
        isNew: false,
        description: 'تنظم وزارة العدل مباراة لتوظيف 120 محرراً قضائياً من الدرجة الثالثة.',
        link: '#',
    },
    {
        id: '12',
        title: 'توظيف مربيات ومربيين للتعليم الأولي',
        organization: 'FMPS',
        logoUrl: 'https://picsum.photos/seed/fmps/100/100',
        publishDate: '2023-10-04',
        deadline: '2023-10-15',
        category: 'القطاع الخاص',
        location: 'مراكش',
        isNew: false,
        description: 'المؤسسة المغربية للنهوض بالتعليم الأولي تبحث عن مربيات ومربيين حاصلين على البكالوريا.',
        link: '#',
    },
    {
        id: '13',
        title: 'مباراة القياد 2024',
        organization: 'وزارة الداخلية',
        logoUrl: 'https://picsum.photos/seed/interior/100/100',
        publishDate: '2023-10-01',
        deadline: '2023-10-20',
        category: 'مباريات',
        location: 'القنيطرة',
        isNew: false,
        description: 'مباراة ولوج السلك العادي للمعهد الملكي للإدارة الترابية (قياد).',
        link: '#',
    },
    {
        id: '14',
        title: 'توظيف تقنيين في الكهرباء',
        organization: 'ONEE',
        logoUrl: 'https://picsum.photos/seed/onee/100/100',
        publishDate: '2023-09-30',
        deadline: '2023-10-15',
        category: 'المؤسسات العمومية',
        location: 'أكادير',
        isNew: false,
        description: 'المكتب الوطني للكهرباء والماء الصالح للشرب يعلن عن مباراة توظيف تقنيين.',
        link: '#',
    },
     {
        id: '15',
        title: 'مباراة الأمن الوطني: حراس الأمن',
        organization: 'DGSN',
        logoUrl: 'https://picsum.photos/seed/police/100/100',
        publishDate: '2023-09-28',
        deadline: '2023-10-12',
        category: 'وظائف عسكرية',
        location: 'وطني',
        isNew: false,
        description: 'المديرية العامة للأمن الوطني تعلن عن مباراة لتوظيف 4000 حارس أمن.',
        link: '#',
    },
    {
        id: '16',
        title: 'توظيف مضيفات ومضيفي طيران',
        organization: 'Royal Air Maroc',
        logoUrl: 'https://picsum.photos/seed/ram/100/100',
        publishDate: '2023-09-25',
        deadline: '2023-10-10',
        category: 'القطاع الخاص',
        location: 'الدار البيضاء',
        isNew: false,
        description: 'الخطوط الملكية المغربية تطلق حملة لتوظيف طاقم الطائرة (PNC).',
        link: '#',
    },
    {
        id: '17',
        title: 'Concours ONEE Branche Eau',
        organization: 'ONEE',
        logoUrl: 'https://picsum.photos/seed/water2/100/100',
        publishDate: '2023-09-20',
        deadline: '2023-10-05',
        category: 'المؤسسات العمومية',
        location: 'Rabat',
        isNew: false,
        description: 'Recrutement de 20 Techniciens Spécialisés en Gestion de l\'eau.',
        link: '#',
    }
];

// Generate more jobs to fill pagination (up to 60)
export const MOCK_JOBS: JobPost[] = [
    ...baseJobs,
    ...Array.from({ length: 43 }).map((_, i) => ({
        ...baseJobs[i % baseJobs.length],
        id: `${18 + i}`,
        title: `${baseJobs[i % baseJobs.length].title} - دفعة ${i + 1}`,
        publishDate: `2023-0${9 - Math.floor(i/10)}-${10 + (i % 20)}`,
        isNew: false
    }))
];


export const CATEGORIES: Category[] = [
  { id: '1', name: 'الوظيفة العمومية', count: 145 },
  { id: '2', name: 'القطاع الخاص', count: 89 },
  { id: '3', name: 'وظائف عسكرية', count: 23 },
  { id: '4', name: 'التعليم', count: 56 },
  { id: '5', name: 'الجماعات المحلية', count: 34 },
  { id: '6', name: 'أبناك وتأمين', count: 42 },
];

export const NAV_LINKS = [
  { name: 'الرئيسية', path: '/' },
  { name: 'الوظيفة العمومية', path: '/public' },
  { name: 'القطاع الخاص', path: '/private' },
  { name: 'مؤسسات عمومية', path: '/establishments' },
  { name: 'نماذج المباريات', path: '/exams' },
  { name: 'طلبات التدريب', path: '/internships' },
  { name: 'اتصل بنا', path: '/contact' },
];

export const QUICK_LINKS: QuickLink[] = [
  { name: 'بوابة التشغيل العمومي', url: '#' },
  { name: 'وزارة التربية الوطنية', url: '#' },
  { name: 'CNSS بوابة', url: '#' },
  { name: 'ANAPEC', url: '#' },
  { name: 'Ofppt تسجيل', url: '#' },
  { name: 'الجريدة الرسمية', url: '#' },
];

export const MOST_VIEWED = [
    { id: 'mv1', title: 'مباراة التعليم بالتعاقد 2024', views: 45000 },
    { id: 'mv2', title: 'مباراة الأمن الوطني (حراس الأمن)', views: 32000 },
    { id: 'mv3', title: 'نتائج مباراة القياد', views: 28000 },
    { id: 'mv4', title: 'توظيفات المكتب الشريف للفوسفاط', views: 15000 },
    { id: 'mv5', title: 'مباراة إدارة السجون', views: 12000 },
];

export const COMMON_KEYWORDS = [
  'مباراة التعليم', 'الأمن الوطني', 'الدرك الملكي', 'القوات المسلحة',
  'الجماعات المحلية', 'وزارة العدل', 'الممرضين', 'التكوين المهني',
  'ANAPEC', 'CNSS', 'Office Chérifien des Phosphates', 'ONCF'
];
