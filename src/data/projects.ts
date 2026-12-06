export type ProjectCategory =
  | "حمل‌ونقل"
  | "محیط‌زیست"
  | "بازآفرینی شهری"
  | "زیرساخت شهری"
  | "فضای سبز";
export type ProjectStatus = "در حال اجرا" | "مراحل پایانی" | "تکمیل فاز اول";

export type ProjectPhoto = { src: string; phase: string; date: string };
export type CitizenComment = {
  id: string;
  name: string;
  date: string;
  text: string;
  rating: "پیشنهاد" | "رضایت" | "پیگیری";
  likes: number;
};

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  progress: number;
  coords: [number, number];
  district: string;
  address: string;
  budget: string;
  contractor: string;
  startDate: string;
  endDate: string;
  description: string;
  documentUrl?: string;
  images: ProjectPhoto[];
  comments: CitizenComment[];
};

const photo = (src: string, phase: string, date: string): ProjectPhoto => ({
  src: `/images/${src}.webp`,
  phase,
  date,
});

export const projects: Project[] = [
  {
    id: "bahonar",
    shortTitle: "میدان نیروی دریایی",
    title: "تقاطع غیرهمسطح میدان نیروی دریایی / باهنر",
    category: "حمل‌ونقل",
    status: "در حال اجرا",
    progress: 68,
    coords: [37.2719, 49.5861],
    district: "منطقه ۲ شهرداری رشت",
    address: "میدان نیروی دریایی، محور بلوار شهید باهنر",
    budget: "۴۸۰ میلیارد تومان",
    contractor: "شرکت سازه‌گستر گیل",
    startDate: "اردیبهشت ۱۴۰۵",
    endDate: "اسفند ۱۴۰۶",
    description:
      "بهسازی گره ترافیکی جنوب‌شرق شهر با اجرای سازه غیرهمسطح و اصلاح مسیرهای دسترسی پیرامونی.",
    images: [
      photo("bridge-01", "آماده‌سازی کارگاه", "بهار ۱۴۰۵"),
      photo("construction-01", "اجرای سازه", "تابستان ۱۴۰۵"),
      photo("bridge-03", "وضعیت کارگاه", "آذر ۱۴۰۵"),
    ],
    comments: [
      {
        id: "b1",
        name: "مریم رستگار",
        date: "۲ روز پیش",
        text: "اگر مسیرهای جایگزین بهتر اطلاع‌رسانی شوند رفت‌وآمد محله خیلی راحت‌تر می‌شود.",
        rating: "پیشنهاد",
        likes: 18,
      },
      {
        id: "b2",
        name: "رضا نیک‌پی",
        date: "۵ روز پیش",
        text: "پیشرفت کار از ماه قبل محسوس است؛ لطفاً زمان‌بندی مرحله بعد هم منتشر شود.",
        rating: "پیگیری",
        likes: 9,
      },
    ],
  },
  {
    id: "einak",
    shortTitle: "تالاب عینک",
    title: "طرح احیا و بهسازی تالاب عینک رشت",
    category: "محیط‌زیست",
    status: "در حال اجرا",
    progress: 54,
    coords: [37.2728, 49.534],
    district: "منطقه ۴ شهرداری رشت",
    address: "حاشیه تالاب عینک، ورودی بلوار شهید افتخاری",
    budget: "۱۶۵ میلیارد تومان",
    contractor: "مشارکت شهرداری رشت و سازمان پارک‌ها",
    startDate: "خرداد ۱۴۰۵",
    endDate: "شهریور ۱۴۰۶",
    description:
      "بازپیرایی مسیرهای پیاده، حفاظت از حریم تالاب و بهبود دسترسی‌های عمومی با رویکرد اکولوژیک.",
    images: [
      photo("einak1", "پاکسازی و پایش حریم", "بهار ۱۴۰۴"),
      photo("walkway-01", "پاکسازی و پایش حریم", "بهار ۱۴۰۵"),
      photo("park-02", "مسیر دسترسی", "تابستان ۱۴۰۵"),
      photo("park-03", "وضعیت فعلی", "آذر ۱۴۰۵"),
      photo("einak2", "پاکسازی و پایش حریم", "تابستان ۱۴۰۴"),
    ],
    comments: [
      {
        id: "e1",
        name: "سارا زمانی",
        date: "دیروز",
        text: "امیدوارم مسیر دوچرخه هم در طرح نهایی دیده شود و پوشش گیاهی بومی حفظ شود.",
        rating: "پیشنهاد",
        likes: 24,
      },
      {
        id: "e2",
        name: "بهنام پورقاسمی",
        date: "۴ روز پیش",
        text: "پیاده‌روی کنار تالاب برای خانواده‌ها امن‌تر شده است.",
        rating: "رضایت",
        likes: 13,
      },
    ],
  },
  {
    id: "sabzeh",
    shortTitle: "پیاده‌راه مرکزی",
    title: "توسعه پیاده‌راه فرهنگی و بازآفرینی بافت تاریخی",
    documentUrl:
      "https://shafaf.rasht.ir/inc/ajax.ashx?action=download&id=71291d9d-f4da-4ded-b39e-42ec94b758cd&md5=6889F053854FF742357B5D7ABDE02987&csrf=RBCCSBWZEF6CTDKN2YQKKKVQDKU3ER79",
    category: "بازآفرینی شهری",
    status: "مراحل پایانی",
    progress: 83,
    coords: [37.2807, 49.5834],
    district: "منطقه ۱ شهرداری رشت",
    address: "محدوده میدان شهرداری تا سبزه‌میدان",
    budget: "۹۲ میلیارد تومان",
    contractor: "سازمان عمران و بازآفرینی شهری رشت",
    startDate: "آذر ۱۴۰۴",
    endDate: "دی ۱۴۰۵",
    description:
      "ساماندهی کف‌سازی و مبلمان شهری در پیوند با بناهای تاریخی و محور فرهنگی مرکز رشت.",
    images: [
      photo("walkway-02", "مطالعات و کف‌سازی", "بهار ۱۴۰۵"),
      photo("bridge-04", "مبلمان و نورپردازی", "تابستان ۱۴۰۵"),
      photo("park-01", "وضعیت فعلی", "آذر ۱۴۰۵"),
    ],
    comments: [
      {
        id: "s1",
        name: "آرمان صادقی",
        date: "۱ روز پیش",
        text: "فضای پیاده بهتر شده؛ لطفاً برای دسترسی کسبه و باراندازها راهکار مشخص بگذارید.",
        rating: "پیشنهاد",
        likes: 31,
      },
      {
        id: "s2",
        name: "لیلا یوسفی",
        date: "۳ روز پیش",
        text: "نورپردازی اطراف سبزه‌میدان حال‌وهوای خوبی پیدا کرده است.",
        rating: "رضایت",
        likes: 15,
      },
    ],
  },
  {
    id: "gohar",
    shortTitle: "حریم رودخانه‌ها",
    title: "ساماندهی و بهسازی حریم گوهررود و زرجوب",
    category: "زیرساخت شهری",
    status: "در حال اجرا",
    progress: 41,
    coords: [37.2862, 49.5717],
    district: "مناطق ۳ و ۴ شهرداری رشت",
    address: "حاشیه گوهررود و زرجوب، محورهای شهری مجاور",
    budget: "۲۱۰ میلیارد تومان",
    contractor: "شرکت آب‌راه گیلان",
    startDate: "تیر ۱۴۰۵",
    endDate: "آبان ۱۴۰۶",
    description:
      "بهسازی نقاط منتخب حاشیه رودخانه، اصلاح آبروهای سطحی و ساماندهی دسترسی‌های خدماتی.",
    images: [
      photo("bridge-02", "مطالعات بستر", "بهار ۱۴۰۵"),
      photo("construction-02", "اصلاح سازه‌های کناری", "تابستان ۱۴۰۵"),
      photo("bridge-03", "وضعیت فعلی", "آذر ۱۴۰۵"),
    ],
    comments: [
      {
        id: "g1",
        name: "کامران رفیعی",
        date: "۳ روز پیش",
        text: "پاکسازی حاشیه رودخانه باید همراه با کنترل آلودگی بالادست ادامه پیدا کند.",
        rating: "پیگیری",
        likes: 21,
      },
      {
        id: "g2",
        name: "الهام فلاح",
        date: "۶ روز پیش",
        text: "لطفاً محدوده‌های در دست اجرا را با تابلوهای واضح مشخص کنید.",
        rating: "پیشنهاد",
        likes: 8,
      },
    ],
  },
  {
    id: "tram",
    shortTitle: "قطار شهری",
    title: "مطالعات و آماده‌سازی خط نخست قطار شهری رشت",
    category: "حمل‌ونقل",
    status: "تکمیل فاز اول",
    progress: 28,
    coords: [37.2764, 49.5743],
    district: "منطقه ۲ شهرداری رشت",
    address: "محور مرکزی رشت، محدوده مطالعاتی خط یک",
    budget: "۳٬۸۰۰ میلیارد تومان",
    contractor: "سازمان حمل‌ونقل ریلی شهرداری رشت",
    startDate: "مهر ۱۴۰۴",
    endDate: "اسفند ۱۴۰۸",
    description:
      "تکمیل مطالعات امکان‌سنجی و آماده‌سازی مرحله‌ای مسیر پیشنهادی خط نخست حمل‌ونقل ریلی شهری.",
    images: [
      photo("tram-03", "مطالعات مسیر", "بهار ۱۴۰۵"),
      photo("tram-02", "نمونه ایستگاه شهری", "تابستان ۱۴۰۵"),
      photo("tram-01", "آماده‌سازی اولیه", "آذر ۱۴۰۵"),
    ],
    comments: [
      {
        id: "t1",
        name: "پویا شریفی",
        date: "امروز",
        text: "انتشار نقشه مسیر و ایستگاه‌های پیشنهادی برای شهروندان خیلی مفید است.",
        rating: "پیشنهاد",
        likes: 42,
      },
      {
        id: "t2",
        name: "نگار اکبری",
        date: "۲ روز پیش",
        text: "امیدوارم دسترسی محله‌های پرتردد در طراحی نهایی اولویت داشته باشد.",
        rating: "پیگیری",
        likes: 17,
      },
    ],
  },
  {
    id: "lakan",
    shortTitle: "پارک اکولوژیک لاکان",
    title: "پارک بزرگ اکولوژیک و فضای سبز لاکان",
    category: "فضای سبز",
    status: "در حال اجرا",
    progress: 36,
    coords: [37.2468, 49.5864],
    district: "منطقه ۵ شهرداری رشت",
    address: "جنوب شهر، محور لاکان و محدوده توسعه فضای سبز",
    budget: "۱۳۰ میلیارد تومان",
    contractor: "سازمان سیما، منظر و فضای سبز شهری",
    startDate: "فروردین ۱۴۰۵",
    endDate: "مهر ۱۴۰۶",
    description:
      "توسعه فضای سبز عمومی با کاشت سازگار با اقلیم مرطوب گیلان، مسیرهای پیاده و فضاهای مکث.",
    images: [
      photo("park-01", "آماده‌سازی عرصه", "بهار ۱۴۰۵"),
      photo("park-03", "مسیرهای سبز", "تابستان ۱۴۰۵"),
      photo("park-02", "وضعیت فعلی", "آذر ۱۴۰۵"),
    ],
    comments: [
      {
        id: "l1",
        name: "مهدی کاظمی",
        date: "۲ روز پیش",
        text: "برای این پارک، گونه‌های بومی و سایه‌انداز را در اولویت قرار دهید.",
        rating: "پیشنهاد",
        likes: 19,
      },
      {
        id: "l2",
        name: "شادی موسوی",
        date: "یک هفته پیش",
        text: "خوشحال می‌شوم مسیر دسترس‌پذیر برای کالسکه و ویلچر هم در نقشه باشد.",
        rating: "پیشنهاد",
        likes: 12,
      },
    ],
  },
];
