import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  Award,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  ChevronLeft,
  CircleHelp,
  Compass,
  Download,
  FilePlus2,
  Gamepad2,
  GraduationCap,
  HeartHandshake,
  Home as HomeIcon,
  Layers,
  Lightbulb,
  Map as MapIcon,
  Maximize,
  Menu,
  MessageCircle,
  Play,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { scoreAnswer } from "@/lib/progress";

type Page =
  "home" | "maker" | "studio" | "missions" | "map" | "assistant" | "teacher";
type Player = { name: string; role: string };
type TeacherActivity = { id: string; title: string; kind: string };
type Project = { title: string; template: string; date: string };
type AppData = {
  points: number;
  solvedQuestions: string[];
  completedMissions: string[];
  completedMapTasks: string[];
  gameMode: "team" | "challenge";
  players: Player[];
  projects: Project[];
  studioDrafts: string[];
  teacherActivities: TeacherActivity[];
};

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};
type Mission = {
  id: string;
  title: string;
  short: string;
  category: string;
  level: string;
  icon: LucideIcon;
  accent: string;
  story: string;
  questions: Question[];
};

const STORE_KEY = "mahdiclub-prototype-v2";
const initialData: AppData = {
  points: 0,
  solvedQuestions: [],
  completedMissions: [],
  completedMapTasks: [],
  gameMode: "team",
  players: [
    { name: "یار ۱", role: "کاوشگر" },
    { name: "یار ۲", role: "حل‌گر" },
  ],
  projects: [],
  studioDrafts: [],
  teacherActivities: [],
};

function loadData(): AppData {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (!saved) return initialData;
    const parsed = JSON.parse(saved) as Partial<AppData>;
    return {
      ...initialData,
      ...parsed,
      points: Number.isFinite(parsed.points)
        ? Math.max(0, Number(parsed.points))
        : 0,
      solvedQuestions: Array.isArray(parsed.solvedQuestions)
        ? parsed.solvedQuestions
        : [],
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions
        : [],
      completedMapTasks: Array.isArray(parsed.completedMapTasks)
        ? parsed.completedMapTasks
        : [],
      players: Array.isArray(parsed.players)
        ? parsed.players
        : initialData.players,
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      studioDrafts: Array.isArray(parsed.studioDrafts)
        ? parsed.studioDrafts
        : [],
      teacherActivities: Array.isArray(parsed.teacherActivities)
        ? parsed.teacherActivities
        : [],
      gameMode: parsed.gameMode === "challenge" ? "challenge" : "team",
    };
  } catch {
    return initialData;
  }
}

const missions: Mission[] = [
  {
    id: "responsibility",
    title: "انتظار مسئولانه و عدالت‌محور",
    short: "تبدیل امید به اقدام سنجش‌پذیر",
    category: "انتظار پویا",
    level: "سطح تحلیلی",
    icon: Zap,
    accent: "gold",
    story:
      "یک گروه دانش‌آموزی می‌خواهد مفهوم انتظار را به یک اقدام اجتماعی پیوند دهد. مأموریت شما طراحی کاری شدنی، عادلانه و قابل ارزیابی است؛ بدون وعدهٔ نتیجهٔ فوری یا ادعای بی‌پشتوانه.",
    questions: [
      {
        prompt:
          "گروهی می‌خواهد موضوع انتظار را با یک اقدام اجتماعی پیوند دهد. کدام طرح قابل دفاع‌تر است؟",
        options: [
          "نیازی مشخص را شناسایی کند، مسئولیت‌ها و زمان‌بندی را بنویسد و اثر کار را بسنجد.",
          "فقط شعار و پوستر تولید کند و موفقیت را با تعداد بازدیدها بسنجد.",
          "به اعضا وعدهٔ نتیجهٔ فوری بدهد و محدودیت‌های اجرایی را نادیده بگیرد.",
        ],
        answer: 0,
        explain:
          "در این فعالیت آموزشی، انتظار با امیدِ همراهِ مسئولیت و خدمت معنا می‌یابد؛ هدف‌گذاری و سنجش اثر از شعارِ تنها دقیق‌تر است.",
      },
      {
        prompt:
          "بخشی از برنامه به‌دلیل کمبود زمان اجرا نمی‌شود. واکنش مسئولانه‌تر کدام است؟",
        options: [
          "بخش انجام‌نشده را پنهان کنیم تا گزارش کامل به‌نظر برسد.",
          "همان برنامه را بدون تغییر ادامه دهیم، حتی اگر کیفیت افت کند.",
          "دامنهٔ کار را واقع‌بینانه اصلاح کنیم، دلیل را شفاف بگوییم و مسئولیت‌ها را دوباره تقسیم کنیم.",
        ],
        answer: 2,
        explain:
          "گزارش صادقانه و اصلاح برنامه، اعتماد گروه را حفظ می‌کند و مسئولیت‌پذیری را به رفتار قابل مشاهده تبدیل می‌سازد.",
      },
      {
        prompt:
          "برای سنجش اثر یک پروژهٔ خدمت‌رسانی، کدام شاخص از همه معنادارتر است؟",
        options: [
          "تعداد شعارها و پیام‌های منتشرشده در گروه.",
          "نیازِ پاسخ‌گرفته‌شده و بازخورد دریافت‌کنندگان، بدون ثبت اطلاعات شخصی آنان.",
          "تعداد عکس‌هایی که از فعالیت گرفته شده است.",
        ],
        answer: 1,
        explain:
          "شاخص خوب نشان می‌دهد مسئله‌ای واقعی تا چه حد بهتر شده است؛ حفظ حریم خصوصی بخشی از اجرای مسئولانه است.",
      },
    ],
  },
  {
    id: "stories",
    title: "پژوهش‌گرِ منبع‌شناس مهدوی",
    short: "ردیابی نقل و تفکیک روایت از داستان",
    category: "سواد منبع و روایت",
    level: "سطح تحلیلی",
    icon: BookOpen,
    accent: "blue",
    story:
      "یک نقل‌قول در چند کانال به امام مهدی نسبت داده شده، اما ارجاع روشنی ندارد. گروه پژوهش باید مسیر نقل را بررسی کند، میان داده و برداشت فرق بگذارد و دربارهٔ میزان اطمینان دقیق حرف بزند.",
    questions: [
      {
        prompt:
          "برای ارزیابی نقل‌قولی که به یک منبع دینی نسبت داده شده، کدام روش دقیق‌تر است؟",
        options: [
          "مشخصات ارجاع را تا منبع قابل بررسی دنبال کنیم، متن و زمینه را بسنجیم و در صورت نیاز از آموزگار یا پژوهشگر کمک بگیریم.",
          "تعداد بازنشرها را نشانهٔ درستی نقل بدانیم.",
          "اگر عبارت با موضوع سازگار بود، آن را بدون ارجاع بازنشر کنیم.",
        ],
        answer: 0,
        explain:
          "رواج یک عبارت جای ارجاع و بررسی را نمی‌گیرد. این مأموریت نقل‌قول یا حدیث تازه‌ای را معتبر اعلام نمی‌کند.",
      },
      {
        prompt:
          "دو وب‌سایت یک نقل را تکرار کرده‌اند، اما هر دو به همدیگر ارجاع می‌دهند و مأخذ نخستین روشن نیست. نتیجهٔ محتاطانه چیست؟",
        options: [
          "وجود دو وب‌سایت برای اثبات اعتبار نقل کافی است.",
          "اعتبار مستقل هنوز روشن نیست؛ باید رد ارجاع را تا مأخذ قابل بررسی دنبال کرد و فعلاً نقل را قطعی معرفی نکرد.",
          "یکی از دو وب‌سایت را بدون بررسی بیشتر منبع اصلی فرض کنیم.",
        ],
        answer: 1,
        explain:
          "تکرار یک ادعا در منابعی که از یکدیگر رونویسی کرده‌اند، شاهد مستقل به‌حساب نمی‌آید.",
      },
      {
        prompt:
          "می‌خواهید ویدیوی داستانی با الهام از فرهنگ مهدوی بسازید. برای حفظ امانت علمی چه می‌کنید؟",
        options: [
          "جمله‌های داستانی را به شخصیت دینی نسبت می‌دهیم تا اثر جذاب‌تر شود.",
          "منبعی را که احتمال می‌دهیم وجود داشته باشد، در پایان درج می‌کنیم.",
          "اثر را داستانی/تخیلی معرفی می‌کنیم و هیچ جملهٔ ساخته‌شده‌ای را نقل معتبر نمی‌نامیم.",
        ],
        answer: 2,
        explain:
          "مرزبندی روشن میان آفرینش ادبی و نقل دینی، اعتماد مخاطب را نگه می‌دارد و از انتساب نادرست جلوگیری می‌کند.",
      },
    ],
  },
  {
    id: "companions",
    title: "عدالت در جامعه و کنش جمعی",
    short: "تصمیم منصفانه با شواهد و گفت‌وگو",
    category: "عدالت اجتماعی",
    level: "سطح تحلیلی",
    icon: Users,
    accent: "mint",
    story:
      "یک گروه داوطلب در مدرسه می‌خواهد طرحی عادلانه و فراگیر اجرا کند. شما باید معیارهای تصمیم را روشن کنید، شواهد را بشنوید و کرامت و حریم خصوصی افراد را رعایت کنید.",
    questions: [
      {
        prompt:
          "برای یک خدمت داوطلبانه فقط چهار جایگاه هست، اما ده نفر داوطلب‌اند. کدام تصمیم منصفانه‌تر است؟",
        options: [
          "جایگاه‌ها را به دوستان نزدیک برگزارکننده بدهیم تا هماهنگی آسان شود.",
          "معیارهای مرتبط با نیاز، توانایی و نوبت را از پیش اعلام کنیم و امکان مشارکت یا چرخش نقش بدهیم.",
          "فقط به کسی نقش بدهیم که بیشترین تبلیغ را برای طرح کرده است.",
        ],
        answer: 1,
        explain:
          "معیار شفاف و مرتبط، فرصت را منصفانه‌تر می‌کند و امکان توضیح و بازبینی تصمیم را می‌دهد.",
      },
      {
        prompt:
          "اعضای گروه دربارهٔ اینکه کدام محله به کمک بیشتری نیاز دارد اختلاف دارند. گام بعدیِ سنجیده چیست؟",
        options: [
          "نظر اکثریت را بدون بررسی بپذیریم تا کار زودتر تمام شود.",
          "بحث را متوقف کنیم و مسئولیت را به یک نفر بسپاریم.",
          "معیار نیاز را تعریف کنیم، داده‌های در دسترس را بی‌طرفانه بسنجیم و دلایل مخالف را هم ثبت کنیم.",
        ],
        answer: 2,
        explain:
          "تصمیم جمعیِ عادلانه بر معیار روشن و شنیدن دیدگاه‌های متفاوت تکیه دارد، نه شتاب یا فشار گروهی.",
      },
      {
        prompt:
          "برای گزارش اثر فعالیت، کدام شیوه با کرامت دریافت‌کنندگان سازگارتر است؟",
        options: [
          "نتیجه‌ها را به‌صورت کلی و بدون نام یا تصویر افراد گزارش کنیم و بازخورد آنان را با رضایت بگیریم.",
          "از افراد عکس بگیریم تا گزارش باورپذیرتر شود، حتی اگر رضایت نداده باشند.",
          "فقط تعداد داوطلبان را گزارش کنیم و نیاز دریافت‌کنندگان را نسنجیم.",
        ],
        answer: 0,
        explain:
          "ارزیابی اثر مهم است، اما نباید برای اثبات موفقیت، حریم خصوصی یا کرامت افراد نادیده گرفته شود.",
      },
    ],
  },
  {
    id: "clarity",
    title: "سواد رسانه‌ای و ادعاهای ظهور",
    short: "تفکیک خبر، تفسیر و ادعای بی‌منبع",
    category: "نقد ادعا و رسانه",
    level: "سطح پیشرفته",
    icon: ShieldCheck,
    accent: "violet",
    story:
      "پیامی پربازدید، رخدادی روز را به نشانه‌ای قطعی برای ظهور نسبت می‌دهد اما مأخذ مشخصی ارائه نمی‌کند. مأموریت شما تفکیک دادهٔ قابل بررسی از برداشت و جلوگیری از گسترش ادعای تأییدنشده است.",
    questions: [
      {
        prompt:
          "پیامی بی‌نام زمان مشخصی برای ظهور اعلام می‌کند و به «منابع معتبر» اشاره دارد، اما هیچ ارجاعی نمی‌دهد. چه باید کرد؟",
        options: [
          "پیام را به‌عنوان احتمال بازنشر کنیم تا دیگران هم بررسی کنند.",
          "با توجه به تعداد بازدیدها، ادعا را جدی و معتبر بدانیم.",
          "از بازنشر خودداری کنیم، ارجاع دقیق بخواهیم و تا بررسی منبع، آن را ادعای تأییدنشده بنامیم.",
        ],
        answer: 2,
        explain:
          "بازنشرِ پرسشی هم می‌تواند ادعای نادرست را گسترش دهد. بدون ارجاع قابل بررسی نباید نتیجهٔ قطعی ساخت.",
      },
      {
        prompt:
          "کسی یک بحران خبری را دلیل قطعیِ نزدیک‌شدن ظهور می‌داند. پاسخ پژوهش‌گرانه‌تر چیست؟",
        options: [
          "مشاهده‌های مستند را از تفسیر جدا کنیم و برای تطبیق قطعی رخداد با پیش‌گویی، مدرک معتبر بخواهیم.",
          "شدت بحران را به‌تنهایی نشانهٔ قطعی بدانیم.",
          "برای قانع‌کردن دیگران، جزئیات پیام را پررنگ‌تر بازگو کنیم.",
        ],
        answer: 0,
        explain:
          "گزارشِ رخداد با تفسیر آن یکی نیست؛ نسبت‌دادن قطعیِ یک رویداد به نشانه‌ای خاص نیازمند پشتوانهٔ معتبر است.",
      },
      {
        prompt:
          "متوجه می‌شوید خودتان خبر مهدویِ تأییدنشده‌ای را بازنشر کرده‌اید. اصلاح مسئولانه کدام است؟",
        options: [
          "بی‌صدا پیام را پاک کنیم و امیدوار باشیم کسی متوجه نشده باشد.",
          "در همان کانال اصلاحیهٔ روشن بگذاریم، منبع بررسی‌شده یا نبودِ منبع را توضیح دهیم و از مخاطبان بخواهیم بازنشر نکنند.",
          "برای حفظ اعتبار خود، مسئولیت را به فرستندهٔ قبلی نسبت دهیم.",
        ],
        answer: 1,
        explain:
          "اصلاح باید به همان اندازه در دسترس باشد که ادعای اولیه بود؛ شفافیت و پذیرش مسئولیت اعتماد را ترمیم می‌کند.",
      },
    ],
  },
];

const mapTasks = [
  {
    id: "self",
    title: "پژوهشِ منبع‌محور مهدوی",
    icon: Target,
    action:
      "یک مفهوم مانند انتظار مسئولانه را انتخاب کن؛ مشخصات دو منبعِ معرفی‌شده از سوی آموزگار را ثبت و در سه خط شباهت یا تفاوت دیدگاهشان را مقایسه کن.",
    question: "کدام نشانه به‌تنهایی برای معتبر دانستن یک نقل کافی نیست؟",
  },
  {
    id: "help",
    title: "طرحِ عدالت و خدمت",
    icon: HeartHandshake,
    action:
      "یک نیاز واقعی در مدرسه یا محله را مشخص کن؛ برای اقدام کوچک، نقش‌ها، زمان‌بندی و یک شاخص سنجش اثر بنویس.",
    question: "چطور می‌توان اثر خدمت را بدون نقض حریم خصوصی سنجید؟",
  },
  {
    id: "learn",
    title: "راستی‌آزمایی ادعای رسانه‌ای",
    icon: Lightbulb,
    action:
      "یک پیام پربازدید دربارهٔ مهدویت را انتخاب کن؛ فرستنده، تاریخ، ارجاع اصلی و تفاوتِ واقعیت با تفسیر را در یک برگه بررسی کن و تا راستی‌آزمایی بازنشر نکن.",
    question: "اگر زنجیرهٔ ارجاع به منبع قابل بررسی نرسید، چه نتیجه‌ای باید ثبت شود؟",
  },
  {
    id: "ethics",
    title: "گفت‌وگوی پژوهش‌گرانه",
    icon: Compass,
    action:
      "یک پرسش مهدویِ مورد گفت‌وگو را به سه بخشِ ادعا، شاهد و برداشت تفکیک کن؛ سپس یک پرسش محترمانه برای روشن‌شدن شاهدها بنویس.",
    question: "در گفت‌وگوی علمی، چگونه می‌توان با دیدگاه مخالف برخورد کرد؟",
  },
];

const portals: {
  page: Page;
  title: string;
  text: string;
  icon: LucideIcon;
  color: string;
  action: string;
}[] = [
  {
    page: "maker",
    title: "بازی‌ساز مهدوی",
    text: "ایده‌ات را به یک بازی کوچک تبدیل کن",
    icon: Gamepad2,
    color: "sky",
    action: "ساخت بازی",
  },
  {
    page: "studio",
    title: "استودیوی محتوا",
    text: "سناریو و طرح محتوای دیجیتال بساز",
    icon: Layers,
    color: "purple",
    action: "ورود به استودیو",
  },
  {
    page: "missions",
    title: "اتاق مأموریت",
    text: "منبع‌شناسی، عدالت‌ورزی و انتظار مسئولانه را بیازما",
    icon: Target,
    color: "gold",
    action: "شروع مأموریت",
  },
  {
    page: "map",
    title: "نقشهٔ یاران و انتظار",
    text: "چهار تمرین پژوهشی و اجتماعیِ قابل اجرا",
    icon: MapIcon,
    color: "mint",
    action: "دیدن نقشه",
  },
  {
    page: "assistant",
    title: "یار خلاق مهدوی",
    text: "برای پروژهٔ بعدی‌ات الهام بگیر",
    icon: Bot,
    color: "blue",
    action: "گفت‌وگو",
  },
];

const navItems: { id: Page; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "اتاق فرمان", icon: HomeIcon },
  { id: "maker", label: "بازی‌ساز", icon: Gamepad2 },
  { id: "studio", label: "استودیو", icon: Layers },
  { id: "missions", label: "مأموریت‌ها", icon: Target },
  { id: "map", label: "نقشهٔ یاران", icon: MapIcon },
  { id: "assistant", label: "یار خلاق", icon: Bot },
  { id: "teacher", label: "پنل معلم", icon: GraduationCap },
];

const pageTitles: Record<Page, string> = {
  home: "اتاق فرمان",
  maker: "بازی‌ساز مهدوی",
  studio: "استودیوی محتوا",
  missions: "اتاق مأموریت",
  map: "نقشهٔ یاران و انتظار",
  assistant: "یار خلاق مهدوی",
  teacher: "پنل همراه معلم",
};

function LogoMark() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <span className="logo-orbit" />
      <Star size={22} fill="currentColor" strokeWidth={1.5} />
    </div>
  );
}
function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <span style={{ width: `${value}%` }} />
      </div>
      {label && <span className="progress-label">{label}</span>}
    </div>
  );
}
function SectionHeading({
  eyebrow,
  title,
  description,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-icon">
        <Icon size={23} />
      </div>
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
function downloadFile(
  filename: string,
  content: string,
  type = "text/plain;charset=utf-8"
) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Home() {
  const [data, setData] = useState<AppData>(loadData);
  const [page, setPage] = useState<Page>("home");
  const [activeMission, setActiveMission] = useState(missions[0].id);
  const [feedback, setFeedback] = useState<{
    key: string;
    correct: boolean;
    text: string;
  } | null>(null);
  const [selectedTask, setSelectedTask] = useState(mapTasks[0].id);
  const [showTouchMode, setShowTouchMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [gameTemplate, setGameTemplate] = useState("ماجراجویی و کشف نشانه‌ها");
  const [gameTitle, setGameTitle] = useState("");
  const [studioType, setStudioType] = useState("داستان دیجیتال");
  const [studioText, setStudioText] = useState("");
  const [studioStyle, setStudioStyle] = useState("تصویرسازی شاد");
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantMessages, setAssistantMessages] = useState<
    { from: "user" | "helper"; text: string }[]
  >([
    {
      from: "helper",
      text: "سلام! من نسخهٔ نمایشیِ یار خلاق هستم. موضوعت را بگو تا یک پیشنهاد آموزشیِ ساده بسازیم.",
    },
  ]);
  const [teacherTitle, setTeacherTitle] = useState("");
  const [teacherKind, setTeacherKind] = useState("فعالیت گروهی");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch {
      /* storage may be disabled */
    }
  }, [data]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const syncFullscreen = () =>
      setShowTouchMode(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const progress = Math.round(
    (data.completedMissions.length / missions.length) * 100
  );
  const mission =
    missions.find(item => item.id === activeMission) ?? missions[0];
  const task = mapTasks.find(item => item.id === selectedTask) ?? mapTasks[0];
  const badges = useMemo(
    () => [
      ...(data.solvedQuestions.length >= 1 ? ["شروع‌کنندهٔ کنجکاو"] : []),
      ...(data.completedMissions.length >= 1 ? ["کاوشگر شهر دانایی"] : []),
      ...(data.completedMissions.length >= 4 ? ["یارِ چهار مسیر"] : []),
      ...(data.completedMapTasks.length >= 1 ? ["همراه مهربان"] : []),
    ],
    [
      data.solvedQuestions.length,
      data.completedMissions.length,
      data.completedMapTasks.length,
    ]
  );

  const navigate = (next: Page) => {
    setPage(next);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const startMission = (id: string) => {
    setActiveMission(id);
    setFeedback(null);
    navigate("missions");
  };
  const answerQuestion = (questionIndex: number, choice: number) => {
    const key = `${mission.id}:${questionIndex}`;
    const q = mission.questions[questionIndex];
    const result = scoreAnswer(data, mission, questionIndex, choice);
    if (result.alreadySolved) {
      setFeedback({
        key,
        correct: true,
        text: "این چالش را قبلاً حل کرده‌ای؛ عالیه!",
      });
      return;
    }
    if (!result.correct) {
      setFeedback({
        key,
        correct: false,
        text: "هنوز نه؛ یک بار دیگر فکر کن. امتیازی کم نمی‌شود.",
      });
      return;
    }
    setFeedback({ key, correct: true, text: q.explain });
    if (result.missionCompletedNow)
      setToast("مأموریت کامل شد؛ نشان تازه‌ای گرفتی!");
    setData(old => {
      const next = scoreAnswer(old, mission, questionIndex, choice);
      return {
        ...old,
        points: next.points,
        solvedQuestions: next.solvedQuestions,
        completedMissions: next.completedMissions,
      };
    });
  };

  const addMapTask = () => {
    if (data.completedMapTasks.includes(task.id)) {
      setToast("این فعالیت را قبلاً ثبت کرده‌ای.");
      return;
    }
    setData(old => ({
      ...old,
      completedMapTasks: [...old.completedMapTasks, task.id],
      points: old.points + 15,
    }));
    setToast("فعالیت ثبت شد؛ ۱۵ امتیاز گرفتی.");
  };

  const saveGame = () => {
    const title = gameTitle.trim() || "ماجراجویی شهر دانایی";
    setData(old => ({
      ...old,
      projects: [
        {
          title,
          template: gameTemplate,
          date: new Date().toLocaleDateString("fa-IR"),
        },
        ...old.projects,
      ],
    }));
    setGameTitle("");
    setToast("طرح بازی در همین مرورگر ذخیره شد.");
  };
  const saveStudioDraft = () => {
    if (!studioText.trim()) {
      setToast("اول یک ایده یا سناریو بنویس.");
      return;
    }
    setData(old => ({
      ...old,
      studioDrafts: [
        `${studioType} — ${studioText.trim()}`,
        ...old.studioDrafts,
      ],
    }));
    setToast("پیش‌نویس در همین مرورگر ذخیره شد.");
  };
  const sendAssistant = () => {
    const topic = assistantInput.trim();
    if (!topic) return;
    const response = `ایدهٔ پیشنهادی برای «${topic}»: یک گروه کوچک در «شهر دانایی» سه نشانه پیدا می‌کند؛ هر نفر یک نقش می‌گیرد، با یک پرسش تصمیم می‌گیرد و در پایان یک کار خوبِ قابل انجام برای مدرسه یا محله انتخاب می‌کند. برای نسخهٔ نهایی، سن مخاطب و منبع‌های آموزشی را با معلم بررسی کن.`;
    setAssistantMessages(old => [
      ...old,
      { from: "user", text: topic },
      { from: "helper", text: response },
    ]);
    setAssistantInput("");
  };
  const addTeacherActivity = () => {
    if (!teacherTitle.trim()) {
      setToast("عنوان فعالیت را وارد کن.");
      return;
    }
    setData(old => ({
      ...old,
      teacherActivities: [
        { id: `${Date.now()}`, title: teacherTitle.trim(), kind: teacherKind },
        ...old.teacherActivities,
      ],
    }));
    setTeacherTitle("");
    setToast("فعالیت برای این مرورگر ثبت شد.");
  };
  const updatePlayer = (index: number, field: keyof Player, value: string) => {
    setData(old => ({
      ...old,
      players: old.players.map((player, i) =>
        i === index ? { ...player, [field]: value } : player
      ),
    }));
  };
  const changePlayers = (count: number) => {
    setData(old => ({
      ...old,
      players: Array.from(
        { length: count },
        (_, i) =>
          old.players[i] ?? {
            name: `یار ${i + 1}`,
            role: ["کاوشگر", "حل‌گر", "پرسش‌گر", "راهنما"][i],
          }
      ),
    }));
  };
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement)
        await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
      setShowTouchMode(Boolean(document.fullscreenElement));
    } catch {
      setToast("حالت تمام‌صفحه در این مرورگر یا دستگاه در دسترس نیست.");
    }
  };
  const resetProgress = () => {
    if (
      !window.confirm("همهٔ امتیازها و اطلاعات ذخیره‌شده در این مرورگر پاک شود؟")
    )
      return;
    setData(initialData);
    setAssistantMessages([
      {
        from: "helper",
        text: "سلام! من نسخهٔ نمایشیِ یار خلاق هستم. موضوعت را بگو تا یک پیشنهاد آموزشیِ ساده بسازیم.",
      },
    ]);
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      /* storage may be disabled */
    }
    setToast("پیشرفت این مرورگر پاک شد.");
  };

  const renderHome = () => (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="live-dot" /> مرکز یادگیری و پژوهش مهدوی
          </div>
          <h1>
            با امید بیاموز،
            <br />
            <em>مسئولانه عمل کن</em>
          </h1>
          <p>
            در مأموریت‌های سناریومحور، منبع را بسنج، عدالت را در تصمیم‌ها تمرین
            کن و امید را به اقدام مسئولانه تبدیل کن.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary btn-large"
              onClick={() => startMission(missions[0].id)}
            >
              <Play size={19} fill="currentColor" /> شروع مأموریت{" "}
              <ArrowLeft size={17} />
            </button>
            <button
              className="btn btn-ghost btn-large"
              onClick={() => navigate("maker")}
            >
              <WandSparkles size={18} /> ساخت یک بازی
            </button>
          </div>
          <div className="hero-note">
            <ShieldCheck size={15} /> پیشرفت روی همین دستگاه ذخیره می‌شود
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="planet planet-main">
            <LogoMark />
          </div>
          <div className="float-chip chip-a">
            <Gamepad2 size={20} />
          </div>
          <div className="float-chip chip-b">
            <BookOpen size={19} />
          </div>
          <div className="float-chip chip-c">
            <Sparkles size={18} />
          </div>
          <div className="hero-art-caption">
            <span>۰۱ / ۰۴</span>
            <b>مسیر یادگیری</b>
          </div>
        </div>
        <div className="hero-bottom">
          <span>ششمین جشنوارهٔ علمی، فرهنگی و هنری مهدویت</span>
          <span className="hero-bottom-line" />
          <span>نسخهٔ آغازین · محیط نمونه</span>
        </div>
      </section>

      <section className="stats-row" aria-label="وضعیت پیشرفت">
        <div className="stat-card">
          <div className="stat-icon stat-gold">
            <Trophy size={20} />
          </div>
          <div>
            <strong>{data.points.toLocaleString("fa-IR")}</strong>
            <span>امتیاز من</span>
          </div>
          <small>XP</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-blue">
            <Target size={20} />
          </div>
          <div>
            <strong>
              {data.completedMissions.length.toLocaleString("fa-IR")} <i>/ ۴</i>
            </strong>
            <span>مأموریت کامل‌شده</span>
          </div>
          <small>{progress.toLocaleString("fa-IR")}%</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-mint">
            <Award size={20} />
          </div>
          <div>
            <strong>{badges.length.toLocaleString("fa-IR")}</strong>
            <span>نشان افتخار</span>
          </div>
          <small>
            <Star size={14} />
          </small>
        </div>
      </section>

      <div className="section-title-row">
        <div>
          <div className="eyebrow">انتخاب مسیر</div>
          <h2>درگاه‌های اتاق فرمان</h2>
        </div>
        <button className="text-button" onClick={() => navigate("missions")}>
          همهٔ مأموریت‌ها <ArrowLeft size={16} />
        </button>
      </div>
      <section className="portal-grid">
        {portals.map(
          (
            { page: portalPage, title, text, icon: Icon, color, action },
            index
          ) => (
            <button
              key={portalPage}
              className={`portal-card portal-${color}`}
              onClick={() => navigate(portalPage)}
            >
              <div className="portal-top">
                <span className="portal-icon">
                  <Icon size={23} />
                </span>
                <span className="portal-index">۰{index + 1}</span>
              </div>
              <div className="portal-copy">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="portal-cta">
                {action}
                <ArrowUpLeft size={17} />
              </span>
            </button>
          )
        )}
      </section>

      <section className="home-lower">
        <div className="panel-card continue-card">
          <div className="panel-head">
            <div>
              <div className="eyebrow">ادامهٔ مسیر</div>
              <h3>اولین قدمت را بردار</h3>
            </div>
            <span className="mini-orbit">
              <Compass size={21} />
            </span>
          </div>
          <p>
            در مأموریت «انتظار مسئولانه و عدالت‌محور» سه سناریوی تحلیلی را بررسی
            کن و هر پاسخ را با دلیل انتخاب کن.
          </p>
          <ProgressBar
            value={
              data.completedMissions.includes("responsibility")
                ? 100
                : Math.round(
                    (data.solvedQuestions.filter(id =>
                      id.startsWith("responsibility:")
                    ).length /
                      3) *
                      100
                  )
            }
            label={`${data.solvedQuestions.filter(id => id.startsWith("responsibility:")).length.toLocaleString("fa-IR")} از ۳ چالش`}
          />
          <button
            className="btn btn-primary"
            onClick={() => startMission("responsibility")}
          >
            ادامهٔ مأموریت <ChevronLeft size={17} />
          </button>
        </div>
        <div className="panel-card badge-card">
          <div className="panel-head">
            <div>
              <div className="eyebrow">افتخارات</div>
              <h3>نشان‌های تو</h3>
            </div>
            <span className="badge-medal">
              <Award size={23} />
            </span>
          </div>
          {badges.length ? (
            <div className="badge-list">
              {badges.map((badge, i) => (
                <span key={badge} className="badge-pill">
                  <Star size={14} fill="currentColor" />
                  {badge}
                  <i>۰{(i + 1).toLocaleString("fa-IR")}</i>
                </span>
              ))}
            </div>
          ) : (
            <div className="empty-badges">
              <Star size={17} /> با حل اولین چالش، نشان آغاز را بگیر.
            </div>
          )}
          <div className="badge-foot">
            <span>گام بعدی</span>
            <span>
              {data.completedMissions.length >= 4
                ? "همهٔ مسیرها روشن شد"
                : `${(4 - data.completedMissions.length).toLocaleString("fa-IR")} مأموریت تا نشان نهایی`}
            </span>
          </div>
        </div>
      </section>
    </>
  );

  const renderMissions = () => (
    <>
      <SectionHeading
        eyebrow="بخش ۰۱ · تحلیل و پژوهش مهدوی"
        title="اتاق مأموریت"
        description="چهار مأموریت سناریومحور در انتظار مسئولانه، منبع‌شناسی، عدالت اجتماعی و سواد رسانه‌ای؛ پاسخ‌ها را با شاهد و پیامد بسنج."
        icon={Target}
      />
      <section className="mission-layout">
        <div className="mission-list">
          {missions.map((item, i) => {
            const done = data.completedMissions.includes(item.id);
            const solved = data.solvedQuestions.filter(key =>
              key.startsWith(`${item.id}:`)
            ).length;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMission(item.id);
                  setFeedback(null);
                }}
                className={`mission-list-card ${item.accent} ${activeMission === item.id ? "selected" : ""}`}
              >
                <span className="mission-number">
                  ۰{(i + 1).toLocaleString("fa-IR")}
                </span>
                <span className="mission-mini-icon">
                  <item.icon size={19} />
                </span>
                <span className="mission-list-copy">
                  <b>{item.title}</b>
                  <small>{item.short}</small>
                </span>
                <span className="mission-status">
                  {done ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    `${solved.toLocaleString("fa-IR")}/۳`
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className={`mission-focus ${mission.accent}`}>
          <div className="mission-focus-top">
            <div className="mission-orb">
              <mission.icon size={27} />
            </div>
            <span className="tag tag-dark">{mission.category}</span>
            <span className="tag tag-level">{mission.level}</span>
            <span className="mission-progress-count">
              {data.completedMissions.includes(mission.id)
                ? "تکمیل‌شده"
                : "۳ چالش"}
            </span>
          </div>
          <div className="eyebrow">مأموریت منتخب</div>
          <h2>{mission.title}</h2>
          <p className="mission-story">{mission.story}</p>
          <div className="challenge-list">
            {mission.questions.map((q, i) => {
              const key = `${mission.id}:${i}`;
              const solved = data.solvedQuestions.includes(key);
              const currentFeedback = feedback?.key === key ? feedback : null;
              return (
                <article
                  key={key}
                  className={`challenge-card ${solved ? "challenge-solved" : ""}`}
                >
                  <div className="challenge-meta">
                    <span>چالش ۰{(i + 1).toLocaleString("fa-IR")}</span>
                    {solved && (
                      <span className="solved-text">
                        <CheckCircle2 size={14} /> حل‌شده
                      </span>
                    )}
                  </div>
                  <h3>{q.prompt}</h3>
                  <div className="answer-list">
                    {q.options.map((option, answerIndex) => (
                      <button
                        key={option}
                        className={`answer-option ${currentFeedback && answerIndex === q.answer && currentFeedback.correct ? "answer-right" : ""}`}
                        onClick={() => answerQuestion(i, answerIndex)}
                        disabled={solved}
                      >
                        <span className="answer-dot">
                          {String.fromCharCode(65 + answerIndex)}
                        </span>
                        {option}
                        {solved && answerIndex === q.answer && (
                          <Check size={17} />
                        )}
                      </button>
                    ))}
                  </div>
                  {currentFeedback && (
                    <div
                      className={`answer-feedback ${currentFeedback.correct ? "is-right" : "is-wrong"}`}
                    >
                      <span>
                        {currentFeedback.correct ? "درست است" : "یک بار دیگر"}
                      </span>
                      {currentFeedback.text}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <div className="mission-reward">
            <span>
              <Trophy size={17} /> امتیاز چالش: ۱۰
            </span>
            <span>پاداش تکمیل: ۲۵</span>
          </div>
        </div>
      </section>
      <section className="group-play panel-card">
        <div className="group-header">
          <div className="group-icon">
            <Users size={23} />
          </div>
          <div>
            <div className="eyebrow">بازی گروهی ساده</div>
            <h3>یک تیم، یک مأموریت</h3>
          </div>
          <span className="local-only-label">محلی · بدون اتصال شبکه</span>
        </div>
        <div className="group-controls">
          <div className="mode-switch">
            <button
              className={data.gameMode === "team" ? "active" : ""}
              onClick={() => setData(old => ({ ...old, gameMode: "team" }))}
            >
              همکاری
            </button>
            <button
              className={data.gameMode === "challenge" ? "active" : ""}
              onClick={() =>
                setData(old => ({ ...old, gameMode: "challenge" }))
              }
            >
              رقابت دوستانه
            </button>
          </div>
          <div className="player-count">
            <span>تعداد یارها</span>
            {[1, 2, 3, 4].map(count => (
              <button
                key={count}
                className={data.players.length === count ? "active" : ""}
                onClick={() => changePlayers(count)}
                aria-label={`${count} بازیکن`}
              >
                {count.toLocaleString("fa-IR")}
              </button>
            ))}
          </div>
        </div>
        <div className="player-grid">
          {data.players.map((player, i) => (
            <label key={i} className="player-card">
              <span className="player-avatar">
                {(i + 1).toLocaleString("fa-IR")}
              </span>
              <span className="player-fields">
                <input
                  aria-label={`نام بازیکن ${i + 1}`}
                  value={player.name}
                  onChange={e => updatePlayer(i, "name", e.target.value)}
                  maxLength={20}
                />
                <select
                  aria-label={`نقش بازیکن ${i + 1}`}
                  value={player.role}
                  onChange={e => updatePlayer(i, "role", e.target.value)}
                >
                  <option>کاوشگر</option>
                  <option>حل‌گر</option>
                  <option>پرسش‌گر</option>
                  <option>راهنما</option>
                </select>
              </span>
            </label>
          ))}
        </div>
        <div className="group-footer">
          <p>
            {data.gameMode === "team"
              ? "هر نفر یک نقش می‌گیرد؛ با نوبت و همکاری، چالش مشترک را پیش ببرید."
              : "بازیکنان به نوبت پاسخ می‌دهند؛ امتیازها روی همین دستگاه ثبت می‌شود."}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => startMission("companions")}
          >
            <Play size={16} fill="currentColor" /> آغاز دور گروهی
          </button>
        </div>
      </section>
    </>
  );

  const renderMap = () => (
    <>
      <SectionHeading
        eyebrow="بخش ۰۲ · تمرین میدانی و پژوهش"
        title="نقشهٔ یاران و انتظار"
        description="چهار فعالیت مرحله‌دار برای پیوند دادن فرهنگ مهدوی با پژوهش، خدمت عادلانه، راستی‌آزمایی و گفت‌وگوی مسئولانه."
        icon={MapIcon}
      />
      <div className="map-intro panel-card">
        <div className="map-compass">
          <Compass size={32} />
          <span />
        </div>
        <div>
          <span className="eyebrow">نقشهٔ مسیر تو</span>
          <h3>امیدِ آگاهانه، اقدامِ سنجش‌پذیر</h3>
          <p>
            فعالیت را انتخاب کن، شواهد و نتیجه‌اش را ثبت کن و از انتشار اطلاعات
            شخصی دیگران بپرهیز.
          </p>
        </div>
        <div className="map-count">
          <b>
            {data.completedMapTasks.length.toLocaleString("fa-IR")}
            <i> / ۴</i>
          </b>
          <span>ایستگاه طی‌شده</span>
        </div>
      </div>
      <section className="map-stations">
        {mapTasks.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setSelectedTask(item.id)}
            className={`map-station ${selectedTask === item.id ? "active" : ""} ${data.completedMapTasks.includes(item.id) ? "done" : ""}`}
          >
            <span className="station-number">
              ۰{(i + 1).toLocaleString("fa-IR")}
            </span>
            <span className="station-icon">
              <item.icon size={24} />
            </span>
            <b>{item.title}</b>
            <small>
              {data.completedMapTasks.includes(item.id)
                ? "این ایستگاه تکمیل شد"
                : "برای دیدن فعالیت لمس کن"}
            </small>
            <span className="station-check">
              {data.completedMapTasks.includes(item.id) ? (
                <CheckCircle2 size={18} />
              ) : (
                <ChevronLeft size={18} />
              )}
            </span>
          </button>
        ))}
      </section>
      <section className="map-task-detail panel-card">
        <div className="task-detail-symbol">
          <task.icon size={24} />
        </div>
        <div className="task-detail-copy">
          <div className="eyebrow">
            فعالیت امروز · ایستگاه{" "}
            {mapTasks.findIndex(x => x.id === task.id) + 1}
          </div>
          <h3>{task.action}</h3>
          <p>
            <CircleHelp size={16} />
            {task.question}
          </p>
          <label className="reflection-label">
            یادداشت کوتاه (اختیاری)
            <input
              placeholder="مثلاً: این کار را بعد از کلاس انجام می‌دهم…"
              maxLength={120}
            />
          </label>
        </div>
        <button
          className={`btn ${data.completedMapTasks.includes(task.id) ? "btn-done" : "btn-primary"}`}
          onClick={addMapTask}
        >
          {data.completedMapTasks.includes(task.id) ? (
            <>
              <CheckCircle2 size={18} /> ثبت شده
            </>
          ) : (
            <>
              <Check size={18} /> انجام شد{" "}
              <span className="button-points">+۱۵</span>
            </>
          )}
        </button>
      </section>
      <p className="note-line">
        <ShieldCheck size={15} /> ثبت فعالیت برای بازخورد آموزشی است؛ نیازی به
        واردکردن نام یا اطلاعات شخصی نیست.
      </p>
    </>
  );

  const renderMaker = () => (
    <>
      <SectionHeading
        eyebrow="بخش ۰۳ · خلق و ساخت"
        title="بازی‌ساز مهدوی"
        description="یک قالب بردار، عنوان بازی‌ات را بنویس و طرح اولیه را ذخیره یا به شکل فایل متنی بیرون ببر."
        icon={Gamepad2}
      />
      <div className="maker-layout">
        <section className="panel-card maker-panel">
          <div className="form-section-title">
            <span className="form-step">۱</span>
            <div>
              <b>قالب بازی را انتخاب کن</b>
              <small>یک نقطهٔ شروع برای ایدهٔ تو</small>
            </div>
          </div>
          <div className="template-grid">
            {[
              {
                name: "ماجراجویی و کشف نشانه‌ها",
                icon: Compass,
                blurb: "کاوش در مسیرهای تازه",
              },
              {
                name: "دانستنی‌های مهدوی",
                icon: BookOpen,
                blurb: "پرسش و پاسخ آموزشی",
              },
              {
                name: "پازل و معمای انتظار",
                icon: CircleHelp,
                blurb: "فکر کن و راه را پیدا کن",
              },
              {
                name: "مسئولیت‌پذیری اجتماعی",
                icon: HeartHandshake,
                blurb: "یک مسئله، یک اقدام خوب",
              },
            ].map(item => (
              <button
                key={item.name}
                onClick={() => setGameTemplate(item.name)}
                className={`template-card ${gameTemplate === item.name ? "selected" : ""}`}
              >
                <span>
                  <item.icon size={21} />
                </span>
                <b>{item.name}</b>
                <small>{item.blurb}</small>
                {gameTemplate === item.name && (
                  <CheckCircle2 className="template-check" size={17} />
                )}
              </button>
            ))}
          </div>
          <div className="form-section-title">
            <span className="form-step">۲</span>
            <div>
              <b>ایده‌ات را نام‌گذاری کن</b>
              <small>طرح در همین مرورگر می‌ماند</small>
            </div>
          </div>
          <label className="field-label">
            عنوان بازی
            <input
              value={gameTitle}
              onChange={e => setGameTitle(e.target.value)}
              placeholder="مثلاً: راز باغ دانایی"
              maxLength={60}
            />
          </label>
          <div className="maker-settings">
            <div>
              <span>شیوهٔ بازی</span>
              <b>نوبتی / همکاری</b>
            </div>
            <div>
              <span>بازیکن</span>
              <b>۱ تا ۴ نفر</b>
            </div>
            <div>
              <span>خروجی</span>
              <b>طرح اولیهٔ متنی</b>
            </div>
          </div>
          <button
            className="btn btn-primary btn-large wide-button"
            onClick={saveGame}
          >
            <Sparkles size={18} /> ساخت و ذخیرهٔ طرح <ArrowLeft size={17} />
          </button>
        </section>
        <aside className="maker-preview">
          <div className="preview-window">
            <div className="preview-top">
              <span />
              <span />
              <span />
              <small>پیش‌نمایش طرح</small>
            </div>
            <div className="preview-scene">
              <div className="scene-orbit" />
              <div className="scene-star">
                <Star size={30} fill="currentColor" />
              </div>
              <span className="scene-label">مرحلهٔ ۰۱</span>
              <div className="scene-path">
                <i />
                <i />
                <i />
              </div>
              <div className="scene-card">
                <small>قالب انتخاب‌شده</small>
                <b>{gameTemplate}</b>
                <span>
                  <Gamepad2 size={15} /> همکاری · ۱ تا ۴ نفر
                </span>
              </div>
            </div>
          </div>
          <div className="prototype-disclaimer">
            <CircleHelp size={16} />
            <p>
              این نسخه، پیش‌نمایش ایده و اطلاعات بازی است؛ خروجی اجراییِ قابل
              انتشار بازی هنوز پیاده‌سازی نشده.
            </p>
          </div>
        </aside>
      </div>
      <section className="saved-projects panel-card">
        <div className="panel-head">
          <div>
            <div className="eyebrow">ذخیره‌های این دستگاه</div>
            <h3>طرح‌های بازی من</h3>
          </div>
          <span className="saved-count">
            {data.projects.length.toLocaleString("fa-IR")} طرح
          </span>
        </div>
        {data.projects.length ? (
          <div className="project-list">
            {data.projects.map((project, i) => (
              <div className="project-row" key={`${project.title}-${i}`}>
                <span className="project-icon">
                  <Gamepad2 size={19} />
                </span>
                <div>
                  <b>{project.title}</b>
                  <small>{project.template}</small>
                </div>
                <span className="project-date">{project.date}</span>
                <button
                  className="icon-button"
                  aria-label={`خروجی ${project.title}`}
                  onClick={() =>
                    downloadFile(
                      `${project.title}.txt`,
                      `عنوان: ${project.title}\nقالب: ${project.template}\n\nاین یک طرح مفهومی ذخیره‌شده در نمونهٔ اولیه است.`
                    )
                  }
                >
                  <Download size={18} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FilePlus2 size={23} />
            <span>هنوز طرحی ذخیره نشده؛ اولین بازی‌ات را نام‌گذاری کن.</span>
          </div>
        )}
      </section>
    </>
  );

  const renderStudio = () => (
    <>
      <SectionHeading
        eyebrow="بخش ۰۴ · استودیوی خلاقیت"
        title="از ایده تا پیش‌نمایش"
        description="برای محتوای دیجیتال یک قالب انتخاب کن، سناریوی کوتاهت را بنویس و پیش‌نویس را ذخیره یا دریافت کن."
        icon={Layers}
      />
      <div className="studio-layout">
        <section className="panel-card studio-editor">
          <div className="field-label">
            نوع محتوا
            <select
              value={studioType}
              onChange={e => setStudioType(e.target.value)}
            >
              <option>داستان دیجیتال</option>
              <option>انیمیشن کوتاه</option>
              <option>کتاب تعاملی</option>
              <option>موشن‌گرافیک آموزشی</option>
              <option>اپلیکیشن آموزشی</option>
            </select>
          </div>
          <div className="field-label">
            سبک بصری
            <select
              value={studioStyle}
              onChange={e => setStudioStyle(e.target.value)}
            >
              <option>تصویرسازی شاد</option>
              <option>هندسی ایرانی</option>
              <option>آینده‌نگر و روشن</option>
              <option>دفترچهٔ داستانی</option>
            </select>
          </div>
          <label className="field-label">
            ایده یا سناریوی کوتاه
            <textarea
              value={studioText}
              onChange={e => setStudioText(e.target.value)}
              placeholder="چه کسی در داستان توست؟ چه چیزی یاد می‌گیرد؟"
              rows={6}
              maxLength={600}
            />
            <small className="char-count">
              {studioText.length.toLocaleString("fa-IR")} / ۶۰۰
            </small>
          </label>
          <div className="editor-actions">
            <button className="btn btn-primary" onClick={saveStudioDraft}>
              <Check size={17} /> ذخیرهٔ پیش‌نویس
            </button>
            <button
              className="btn btn-soft"
              onClick={() =>
                studioText.trim() &&
                downloadFile(
                  "پیش‌نویس-محتوا.txt",
                  `نوع: ${studioType}\nسبک: ${studioStyle}\n\n${studioText}`
                )
              }
            >
              خروجی متنی <Download size={16} />
            </button>
          </div>
        </section>
        <section className="studio-preview">
          <div className="preview-label">
            <span className="live-dot" /> پیش‌نمایش زنده
          </div>
          <div className="story-cover">
            <span className="cover-kicker">
              {studioType} · {studioStyle}
            </span>
            <div className="cover-art">
              <div className="cover-sun" />
              <div className="cover-hill hill-one" />
              <div className="cover-hill hill-two" />
              <div className="cover-star">✦</div>
            </div>
            <div className="cover-copy">
              <small>پروژهٔ تازه</small>
              <h3>
                {studioText.split("\n")[0]?.slice(0, 48) ||
                  "عنوان داستان تو اینجا دیده می‌شود"}
              </h3>
              <p>
                {studioText ||
                  "متن سناریوی خودت را وارد کن تا پیش‌نمایش این کارت تغییر کند."}
              </p>
            </div>
            <div className="cover-foot">
              <span>
                <BookOpen size={15} /> طرح اولیه
              </span>
              <span>راهنمای محتوا</span>
            </div>
          </div>
          <p className="note-line">
            <CircleHelp size={15} /> پیش‌نمایش درون‌مرورگری است؛ ابزار ویرایش
            تصویر/انیمیشن واقعی هنوز در این نمونه وجود ندارد.
          </p>
        </section>
      </div>
      <section className="saved-projects panel-card">
        <div className="panel-head">
          <div>
            <div className="eyebrow">پیش‌نویس‌های محلی</div>
            <h3>محتوای ذخیره‌شده</h3>
          </div>
        </div>
        {data.studioDrafts.length ? (
          <div className="draft-list">
            {data.studioDrafts.slice(0, 5).map((draft, i) => (
              <div key={i} className="draft-item">
                <span className="draft-bullet" />
                <span>{draft}</span>
                <button
                  className="icon-button"
                  aria-label="دریافت پیش‌نویس"
                  onClick={() => downloadFile(`محتوا-${i + 1}.txt`, draft)}
                >
                  <Download size={17} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FilePlus2 size={23} />
            <span>پیش‌نویس‌های ساخته‌شده در اینجا فهرست می‌شوند.</span>
          </div>
        )}
      </section>
    </>
  );

  const renderAssistant = () => (
    <>
      <SectionHeading
        eyebrow="بخش ۰۵ · ایده‌پردازی"
        title="یار خلاق مهدوی"
        description="موضوع را بنویس؛ یک الگوی پیشنهادیِ آموزشی بگیر و برای دقیق‌ترشدن، آن را با آموزگار بررسی کن."
        icon={Bot}
      />
      <div className="assistant-layout">
        <aside className="assistant-intro panel-card">
          <div className="assistant-orb">
            <Bot size={35} />
            <span />
          </div>
          <span className="demo-tag">
            <span className="demo-dot" /> نسخهٔ نمایشی
          </span>
          <h3>از یک پرسش شروع کن</h3>
          <p>
            یار خلاق، پاسخ‌های نمونه و قالب‌بندی‌شده می‌سازد. این گفت‌وگو به مدل
            هوش مصنوعی یا اینترنت وصل نیست.
          </p>
          <div className="suggestion-title">
            <Sparkles size={15} /> ایده‌های شروع
          </div>
          {[
            "بازی همکاری دربارهٔ کمک به دیگران",
            "داستان کوتاه دربارهٔ مسئولیت‌پذیری",
            "سه پرسش مسابقه دربارهٔ کار گروهی",
          ].map(idea => (
            <button
              className="suggestion-chip"
              key={idea}
              onClick={() => setAssistantInput(idea)}
            >
              {idea}
              <ArrowUpLeft size={14} />
            </button>
          ))}
        </aside>
        <section className="chat-panel">
          <div className="chat-top">
            <div className="chat-avatar">
              <Bot size={20} />
            </div>
            <div>
              <b>یار خلاق مهدوی</b>
              <small>
                <span className="demo-dot" /> پاسخ نمونه · ذخیرهٔ خودکار در گفتگو
              </small>
            </div>
            <span className="demo-tag">بدون اتصال هوشمند</span>
          </div>
          <div className="chat-messages">
            {assistantMessages.map((item, i) => (
              <div
                key={i}
                className={`chat-message ${item.from === "user" ? "mine" : "theirs"}`}
              >
                <span className="message-avatar">
                  {item.from === "user" ? (
                    <Star size={14} />
                  ) : (
                    <Bot size={15} />
                  )}
                </span>
                <div>{item.text}</div>
              </div>
            ))}
          </div>
          <form
            className="chat-compose"
            onSubmit={e => {
              e.preventDefault();
              sendAssistant();
            }}
          >
            <input
              value={assistantInput}
              onChange={e => setAssistantInput(e.target.value)}
              placeholder="موضوع یا ایده‌ات را بنویس…"
              maxLength={240}
              aria-label="موضوع برای یار خلاق"
            />
            <button
              className="btn btn-primary"
              aria-label="ارسال پیام"
              type="submit"
              disabled={!assistantInput.trim()}
            >
              <Send size={18} />
              <span>ارسال</span>
            </button>
          </form>
          <div className="chat-privacy">
            <ShieldCheck size={14} /> پیام‌ها به سرور فرستاده نمی‌شوند.
          </div>
        </section>
      </div>
    </>
  );

  const renderTeacher = () => (
    <>
      <SectionHeading
        eyebrow="بخش همراه مربی · نمونهٔ محلی"
        title="پنل معلم"
        description="یک فعالیت ساده ثبت کن و پیشرفت همین مرورگر را ببین. این پنل ورود یا اشتراک‌گذاری آنلاین ندارد."
        icon={GraduationCap}
      />
      <div className="teacher-grid">
        <section className="panel-card teacher-form">
          <div className="panel-head">
            <div>
              <div className="eyebrow">ابزار کلاس</div>
              <h3>تعریف فعالیت تازه</h3>
            </div>
            <span className="teacher-form-icon">
              <FilePlus2 size={22} />
            </span>
          </div>
          <label className="field-label">
            عنوان فعالیت
            <input
              value={teacherTitle}
              onChange={e => setTeacherTitle(e.target.value)}
              placeholder="مثلاً: نقشهٔ مهربانی کلاس"
              maxLength={80}
            />
          </label>
          <label className="field-label">
            نوع فعالیت
            <select
              value={teacherKind}
              onChange={e => setTeacherKind(e.target.value)}
            >
              <option>فعالیت گروهی</option>
              <option>پرسش کلاسی</option>
              <option>مأموریت عملی</option>
              <option>پروژهٔ دیجیتال</option>
            </select>
          </label>
          <button className="btn btn-primary" onClick={addTeacherActivity}>
            <Plus size={17} /> ثبت فعالیت
          </button>
          <div className="teacher-notice">
            <ShieldCheck size={17} />
            <span>
              فعالیت‌ها فقط روی همین دستگاه ذخیره می‌شوند. ورود معلم و بارگذاری
              فایل در نسخهٔ بعدی است.
            </span>
          </div>
        </section>
        <section className="panel-card teacher-progress">
          <div className="panel-head">
            <div>
              <div className="eyebrow">مرور پیشرفت</div>
              <h3>وضعیت تجربهٔ فعلی</h3>
            </div>
            <span className="progress-avatar">
              <Activity size={21} />
            </span>
          </div>
          <div className="teacher-stat-row">
            <div>
              <b>{data.points.toLocaleString("fa-IR")}</b>
              <span>امتیاز ثبت‌شده</span>
            </div>
            <div>
              <b>{data.completedMissions.length.toLocaleString("fa-IR")} / ۴</b>
              <span>مأموریت تکمیل‌شده</span>
            </div>
            <div>
              <b>{data.completedMapTasks.length.toLocaleString("fa-IR")} / ۴</b>
              <span>فعالیت نقشه</span>
            </div>
          </div>
          <div className="teacher-progress-bar">
            <div className="panel-head">
              <b>پیشرفت مأموریت‌ها</b>
              <span>{progress.toLocaleString("fa-IR")}%</span>
            </div>
            <ProgressBar value={progress} />
          </div>
          <div className="teacher-activity-list">
            <b>فعالیت‌های تعریف‌شده</b>
            {data.teacherActivities.length ? (
              data.teacherActivities.map(activity => (
                <div className="teacher-activity" key={activity.id}>
                  <span className="teacher-activity-icon">
                    <FilePlus2 size={17} />
                  </span>
                  <span>
                    {activity.title}
                    <small>{activity.kind}</small>
                  </span>
                  <CheckCircle2 size={16} />
                </div>
              ))
            ) : (
              <div className="empty-state">
                <span>هنوز فعالیتی تعریف نشده است.</span>
              </div>
            )}
          </div>
        </section>
      </div>
      <section className="teacher-tools panel-card">
        <div>
          <div className="eyebrow">ابزارهای نمونه</div>
          <h3>مدیریت دادهٔ همین دستگاه</h3>
          <p>پیشرفت برای دانش‌آموز مشخص یا گروه آنلاین تفکیک نمی‌شود.</p>
        </div>
        <button
          className="btn btn-soft"
          onClick={() =>
            downloadFile(
              "گزارش-اتاق-فرمان.json",
              JSON.stringify(data, null, 2),
              "application/json;charset=utf-8"
            )
          }
        >
          <Download size={17} /> دریافت گزارش JSON
        </button>
      </section>
    </>
  );

  const content =
    page === "home"
      ? renderHome()
      : page === "missions"
        ? renderMissions()
        : page === "map"
          ? renderMap()
          : page === "maker"
            ? renderMaker()
            : page === "studio"
              ? renderStudio()
              : page === "assistant"
                ? renderAssistant()
                : renderTeacher();

  return (
    <div className={`app-shell ${showTouchMode ? "touch-mode" : ""}`} dir="rtl">
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand-lockup">
          <LogoMark />
          <div>
            <b>اتاق فرمان</b>
            <small>مهدوی · نسخهٔ ۰۱</small>
          </div>
          <button
            className="sidebar-close"
            onClick={() => setMobileMenu(false)}
            aria-label="بستن منو"
          >
            <X size={20} />
          </button>
        </div>
        <div className="side-label">فضای یادگیری</div>
        <nav className="side-nav" aria-label="ناوبری اصلی">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item ${page === id ? "active" : ""}`}
              onClick={() => navigate(id)}
            >
              <span className="nav-icon">
                <Icon size={19} />
              </span>
              <span>{label}</span>
              {id === "missions" && data.completedMissions.length > 0 && (
                <i>{data.completedMissions.length.toLocaleString("fa-IR")}</i>
              )}
              {page === id && <span className="nav-active-mark" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-progress">
            <div className="side-progress-head">
              <span>پیشرفت مسیر</span>
              <b>{progress.toLocaleString("fa-IR")}%</b>
            </div>
            <ProgressBar value={progress} />
            <small>
              {data.completedMissions.length.toLocaleString("fa-IR")} مأموریت از
              ۴
            </small>
          </div>
          <button className="touch-mode-button" onClick={toggleFullscreen}>
            <Maximize size={17} />
            <span>حالت نمایشگاهی</span>
            <span className="touch-mode-dot" />
          </button>
          <div className="sidebar-footer">
            <span className="footer-star">✦</span>
            <span>بازی کن · بیاموز · خلاق باش</span>
          </div>
        </div>
      </aside>
      {mobileMenu && (
        <button
          className="sidebar-scrim"
          aria-label="بستن منو"
          onClick={() => setMobileMenu(false)}
        />
      )}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              aria-label="بازکردن منو"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={22} />
            </button>
            <div className="breadcrumb">
              <span>اتاق فرمان</span>
              <ChevronLeft size={14} />
              <b>{pageTitles[page]}</b>
            </div>
          </div>
          <div className="topbar-right">
            <span className="topbar-occasion">
              <span className="status-pulse" /> محیط جشنواره
            </span>
            <button className="score-chip" onClick={() => navigate("home")}>
              <span className="score-icon">
                <Zap size={15} fill="currentColor" />
              </span>
              <b>{data.points.toLocaleString("fa-IR")}</b>
              <small>امتیاز</small>
            </button>
            <button
              className="top-avatar"
              onClick={() => navigate("teacher")}
              aria-label="رفتن به پنل معلم"
            >
              ر
            </button>
          </div>
        </header>
        <div className="page-content">
          {content}
          <footer className="main-footer">
            <span>
              اتاق فرمان مهدوی <i>·</i> نسخهٔ اولیهٔ قابل آزمایش
            </span>
            <button onClick={resetProgress}>
              <RotateCcw size={14} /> پاک‌سازی پیشرفت
            </button>
          </footer>
        </div>
      </main>
      <nav className="mobile-bottom-nav" aria-label="ناوبری سریع">
        {navItems.slice(0, 5).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={page === id ? "active" : ""}
            onClick={() => navigate(id)}
          >
            <Icon size={19} />
            <span>{label.replace("اتاق ", "")}</span>
          </button>
        ))}
      </nav>
      {toast && (
        <div className="toast-message" role="status">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
