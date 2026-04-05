/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { 
  ShieldCheck, Zap, CreditCard, MessageCircle, CheckCircle2, ArrowRight,
  Coins, Star, Users, Lock, Globe, TrendingUp, Award, HelpCircle, Plus,
  Minus, Info, ChevronDown, Activity, Menu, X, Languages, ArrowUp, Search,
  Copy, Mail, Share2, Clock, Calculator, Bell, Gift, Trophy, User, Settings,
  LogOut, CreditCard as CardIcon, History, Heart, Share, ExternalLink,
  Smartphone, Monitor, Laptop, Tablet, Check, AlertCircle, RefreshCw,
  Eye, EyeOff, Send, Smile, Image, Paperclip, Mic, Video, MoreVertical,
  ThumbsUp, ThumbsDown, MessageSquare, Repeat, Bookmark, Download,
  Filter, LayoutGrid, List, Grid, Maximize2, Minimize2, Volume2, VolumeX,
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat as RepeatIcon,
  Music, Mic2, Radio, Headphones, Disc, Speaker, Cast, Tv, Smartphone as PhoneIcon,
  Watch, Camera, MousePointer2, Keyboard, Gamepad2, Joystick, Cpu, HardDrive,
  Database, Server, Cloud, Wifi, Bluetooth, Battery, Sun, Moon, Palette
} from "lucide-react";

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Translations ---
type Language = 'uz' | 'ru' | 'en';

const translations = {
  uz: {
    nav: { features: "Xususiyatlar", pricing: "Narxlar", faq: "FAQ", payments: "To'lovlar", channel: "Kanal", contact: "Bog'lanish", account: "Mening Hisobim" },
    hero: { online: "Hozirda {n}+ foydalanuvchi onlayn", title: "O'yin Dunyosida", subtitle: "Cheksiz Imkoniyat", desc: "PopoCoin Uz — O'zbekistondagi eng ishonchli va tezkor tangalar markazi. Biz bilan o'yiningizni yangi bosqichga olib chiqing.", cta: "Paketlarni ko'rish", customers: "5,000+ Mamnun Mijozlar" },
    stats: { sold: "Sotilgan Tangalar", happy: "Mamnun Mijozlar", time: "O'rtacha Vaqt", secure: "Xavfsiz Tranzaksiyalar" },
    features: { tag: "Bizning Afzalliklarimiz", title: "Nega aynan PopoCoin Uz ni tanlashadi?", desc: "Biz faqat eng yaxshi xizmatni emas, balki mijozlarimizga to'liq xavfsizlik va ishonchni taqdim etamiz.", f1: { t: "Ultra-Tezkor Yetkazib Berish", d: "Bizning avtomatlashtirilgan tizimimiz to'lovdan so'ng 5-10 daqiqa ichida tangalarni hisobingizga tushiradi." }, f2: { t: "Maksimal Xavfsizlik", d: "Barcha tranzaksiyalar shifrlangan va rasmiy kanallar orqali amalga oshiriladi. Hisobingiz xavf ostida qolmaydi." }, f3: { t: "Eksklyuziv Narxlar", d: "O'zbekiston bozoridagi eng hamyonbop va raqobatbardosh narxlarni faqat bizning markazimizda topasiz." } },
    pricing: { tag: "Narxlar Jadvali", title: "Eng Mashhur Paketlar", popular: "Eng Mashhur", unit: "Tangalar", currency: "so'm", buy: "Sotib olish", features: ["5-10 daqiqa yetkazib berish", "100% Xavfsiz tranzaksiya", "24/7 Admin yordami"] },
    faq: { tag: "Savol-Javoblar", title: "Ko'p so'raladigan savollar", search: "Savollarni qidirish...", items: [
      { q: "Tangalar qancha vaqtda yetib keladi?", a: "To'lov tasdiqlangandan so'ng, tangalar o'rtacha 5-10 daqiqa ichida hisobingizga tushiriladi." },
      { q: "To'lov xavfsizligi kafolatlanganmi?", a: "Ha, biz faqat rasmiy to'lov tizimlari (Uzcard, Humo, Visa) orqali ishlaymiz." },
      { q: "Agar tangalar kelmasa nima qilish kerak?", a: "Xavotir olmang! Bizning 24/7 qo'llab-quvvatlash xizmatimiz mavjud. Telegram orqali adminimizga murojaat qiling." },
      { q: "Kattaroq miqdorda tanga olsa bo'ladimi?", a: "Albatta! 50,000 tangadan yuqori buyurtmalar uchun admin bilan bog'lanib, maxsus chegirmalarga ega bo'lishingiz mumkin." }
    ]},
    payments: { title: "Barcha To'lovlar Qabul Qilinadi", desc: "Biz O'zbekistondagi barcha asosiy to'lov tizimlari bilan ishlaymiz. Xavfsizligingiz biz uchun birinchi o'rinda." },
    footer: { desc: "O'zbekistondagi eng ishonchli tangalar markazi. Biz bilan o'yin dunyosida yangi cho'qqilarni zabt eting.", links: "Tezkor Havolalar", help: "Yordam", rights: "© 2026 PopoCoin Uz. Barcha huquqlar himoyalangan.", privacy: "Maxfiylik Siyosati", terms: "Foydalanish Shartlari", subscribe: "Yangiliklarga obuna bo'ling", emailPlaceholder: "Emailingizni kiriting" },
    live: { tag: "Yangi Buyurtma", action: "tanga oldi", now: "Hozirgina" },
    calc: { title: "Tanga Kalkulyatori", input: "Tanga miqdorini kiriting", result: "Umumiy narx", info: "1 tanga = 15 so'm" },
    timer: { title: "Chegirma tugashiga qoldi:", hours: "soat", mins: "daqiqa", secs: "soniya" },
    testimonials: { title: "Mijozlarimiz fikri", tag: "Sharhlar" },
    promo: { title: "Promo Kod", placeholder: "Kodni kiriting", apply: "Qo'llash", success: "Kod muvaffaqiyatli qo'llandi!", error: "Noto'g'ri kod" },
    wheel: { title: "Kunlik Bonus", spin: "Aylantirish", win: "Siz yutdingiz:", tryAgain: "Ertaga yana urinib ko'ring" },
    order: { title: "Buyurtma Holati", placeholder: "Buyurtma ID sini kiriting", check: "Tekshirish", status: "Holat:", processing: "Jarayonda", completed: "Bajarildi", notFound: "Topilmadi" },
    referral: { title: "Do'stingizni taklif qiling", desc: "Har bir taklif uchun 500 tanga oling!", generate: "Havola yaratish", copy: "Nusxalash" },
    vip: { title: "VIP Darajalar", bronze: "Bronza", silver: "Kumush", gold: "Oltin", platinum: "Platina" },
    status: { title: "Tizim Holati", online: "Onlayn", maintenance: "Texnik ishlar", lastUpdate: "Oxirgi yangilanish:" }
  },
  ru: {
    nav: { features: "Особенности", pricing: "Цены", faq: "FAQ", payments: "Платежи", channel: "Канал", contact: "Связаться", account: "Мой Аккаунт" },
    hero: { online: "Сейчас {n}+ пользователей онлайн", title: "В Мире Игр", subtitle: "Безграничные Возможности", desc: "PopoCoin Uz — самый надежный и быстрый центр монет в Узбекистане. Поднимите свою игру на новый уровень вместе с нами.", cta: "Посмотреть пакеты", customers: "5,000+ Довольных Клиентов" },
    stats: { sold: "Продано Монет", happy: "Довольных Клиентов", time: "Среднее Время", secure: "Безопасных Транзакций" },
    features: { tag: "Наши Преимущества", title: "Почему выбирают PopoCoin Uz?", desc: "Мы предлагаем не только лучший сервис, но и полную безопасность и доверие нашим клиентам.", f1: { t: "Ультра-быстрая Доставка", d: "Наша автоматизированная система доставит монеты на ваш счет в течение 5-10 минут после оплаты." }, f2: { t: "Максимальная Безопасность", d: "Все транзакции зашифрованы и проводятся через официальные каналы. Ваш аккаунт в безопасности." }, f3: { t: "Эксклюзивные Цены", d: "Самые доступные и конкурентоспособные цены на рынке Узбекистана вы найдете только у нас." } },
    pricing: { tag: "Таблица Цен", title: "Популярные Пакеты", popular: "Популярный", unit: "Монет", currency: "сум", buy: "Купить", features: ["Доставка 5-10 минут", "100% Безопасная транзакция", "24/7 Поддержка админа"] },
    faq: { tag: "Вопросы и Ответы", title: "Часто задаваемые вопросы", search: "Поиск вопросов...", items: [
      { q: "Как быстро приходят монеты?", a: "После подтверждения оплаты монеты зачисляются на ваш счет в среднем в течение 5-10 минут." },
      { q: "Гарантирована ли безопасность оплаты?", a: "Да, мы работаем только через официальные платежные системы (Uzcard, Humo, Visa)." },
      { q: "Что делать, если монеты не пришли?", a: "Не волнуйтесь! У нас есть круглосуточная служба поддержки. Свяжитесь с админом через Telegram." },
      { q: "Можно ли купить монеты в большом количестве?", a: "Конечно! Для заказов свыше 50,000 монет свяжитесь с админом для получения специальных скидок." }
    ]},
    payments: { title: "Все Платежи Принимаются", desc: "Мы работаем со всеми основными платежными системами Узбекистана. Ваша безопасность — наш приоритет." },
    footer: { desc: "Самый надежный центр монет в Узбекистане. Покоряйте новые вершины в мире игр вместе с нами.", links: "Быстрые Ссылки", help: "Помощь", rights: "© 2026 PopoCoin Uz. Все права защищены.", privacy: "Политика Конфиденциальности", terms: "Условия Использования", subscribe: "Подпишитесь на новости", emailPlaceholder: "Введите ваш email" },
    live: { tag: "Новый Заказ", action: "купил монеты", now: "Только что" },
    calc: { title: "Калькулятор Монет", input: "Введите количество монет", result: "Итоговая цена", info: "1 монета = 15 сум" },
    timer: { title: "До конца скидки осталось:", hours: "час", mins: "мин", secs: "сек" },
    testimonials: { title: "Отзывы клиентов", tag: "Отзывы" },
    promo: { title: "Промо Код", placeholder: "Введите код", apply: "Применить", success: "Код успешно применен!", error: "Неверный код" },
    wheel: { title: "Ежедневный Бонус", spin: "Крутить", win: "Вы выиграли:", tryAgain: "Попробуйте завтра" },
    order: { title: "Статус Заказа", placeholder: "Введите ID заказа", check: "Проверить", status: "Статус:", processing: "В обработке", completed: "Завершен", notFound: "Не найдено" },
    referral: { title: "Пригласи друга", desc: "Получите 500 монет за каждого приглашенного!", generate: "Создать ссылку", copy: "Копировать" },
    vip: { title: "VIP Уровни", bronze: "Бронза", silver: "Серебро", gold: "Золото", platinum: "Платина" },
    status: { title: "Статус Системы", online: "Онлайн", maintenance: "Техработы", lastUpdate: "Последнее обновление:" }
  },
  en: {
    nav: { features: "Features", pricing: "Pricing", faq: "FAQ", payments: "Payments", channel: "Channel", contact: "Contact", account: "My Account" },
    hero: { online: "Currently {n}+ users online", title: "In the World of Gaming", subtitle: "Limitless Possibilities", desc: "PopoCoin Uz — the most reliable and fastest coin center in Uzbekistan. Take your gaming to the next level with us.", cta: "View Packages", customers: "5,000+ Happy Customers" },
    stats: { sold: "Coins Sold", happy: "Happy Customers", time: "Average Time", secure: "Secure Transactions" },
    features: { tag: "Our Advantages", title: "Why Choose PopoCoin Uz?", desc: "We offer not just the best service, but complete security and trust to our customers.", f1: { t: "Ultra-Fast Delivery", d: "Our automated system delivers coins to your account within 5-10 minutes after payment." }, f2: { t: "Maximum Security", d: "All transactions are encrypted and conducted through official channels. Your account is safe." }, f3: { t: "Exclusive Prices", d: "You will find the most affordable and competitive prices in the Uzbekistan market only at our center." } },
    pricing: { tag: "Pricing Table", title: "Most Popular Packages", popular: "Most Popular", unit: "Coins", currency: "sum", buy: "Buy Now", features: ["5-10 min delivery", "100% Secure transaction", "24/7 Admin support"] },
    faq: { tag: "Questions & Answers", title: "Frequently Asked Questions", search: "Search questions...", items: [
      { q: "How long does it take for coins to arrive?", a: "After payment confirmation, coins are credited to your account within 5-10 minutes on average." },
      { q: "Is payment security guaranteed?", a: "Yes, we only work through official payment systems (Uzcard, Humo, Visa)." },
      { q: "What should I do if the coins don't arrive?", a: "Don't worry! We have a 24/7 support service. Contact our admin via Telegram." },
      { q: "Can I buy coins in large quantities?", a: "Of course! For orders over 50,000 coins, contact the admin for special discounts." }
    ]},
    payments: { title: "All Payments Accepted", desc: "We work with all major payment systems in Uzbekistan. Your security is our top priority." },
    footer: { desc: "The most reliable coin center in Uzbekistan. Conquer new heights in the gaming world with us.", links: "Quick Links", help: "Help", rights: "© 2026 PopoCoin Uz. All rights reserved.", privacy: "Privacy Policy", terms: "Terms of Use", subscribe: "Subscribe to newsletter", emailPlaceholder: "Enter your email" },
    live: { tag: "New Order", action: "bought coins", now: "Just now" },
    calc: { title: "Coin Calculator", input: "Enter coin amount", result: "Total price", info: "1 coin = 15 sum" },
    timer: { title: "Discount ends in:", hours: "hrs", mins: "mins", secs: "secs" },
    testimonials: { title: "Client Reviews", tag: "Reviews" },
    promo: { title: "Promo Code", placeholder: "Enter code", apply: "Apply", success: "Code applied successfully!", error: "Invalid code" },
    wheel: { title: "Daily Bonus", spin: "Spin", win: "You won:", tryAgain: "Try again tomorrow" },
    order: { title: "Order Status", placeholder: "Enter Order ID", check: "Check", status: "Status:", processing: "Processing", completed: "Completed", notFound: "Not Found" },
    referral: { title: "Refer a Friend", desc: "Get 500 coins for every referral!", generate: "Generate Link", copy: "Copy" },
    vip: { title: "VIP Tiers", bronze: "Bronze", silver: "Silver", gold: "Gold", platinum: "Platinum" },
    status: { title: "System Status", online: "Online", maintenance: "Maintenance", lastUpdate: "Last update:" }
  }
};

// --- Types ---
interface Transaction { id: string; user: string; amount: string; time: string; }
interface Testimonial { id: number; name: string; text: string; rating: number; avatar: string; }

// --- Components ---

const ScrollProgress = () => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setWidth((winScroll / height) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return <div className="fixed top-0 left-0 h-1 bg-yellow-500 z-[200] transition-all duration-100" style={{ width: `${width}%` }} />;
};

const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-yellow-500 text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-yellow-400 transition-all"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const SystemStatus = ({ lang }: { lang: Language }) => {
  const t = translations[lang].status;
  return (
    <div className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 px-4 py-2 rounded-xl">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{t.title}: <span className="text-green-500">{t.online}</span></span>
    </div>
  );
};

const PromoCode = ({ lang }: { lang: Language }) => {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const t = translations[lang].promo;
  const handleApply = () => {
    if (code.toUpperCase() === "POPO2026") { setStatus("success"); confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } }); }
    else setStatus("error");
  };
  return (
    <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-3xl">
      <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2"><Gift className="w-4 h-4 text-yellow-500" /> {t.title}</h3>
      <div className="flex gap-2">
        <input 
          type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder={t.placeholder}
          className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white focus:border-yellow-500 outline-none transition-all"
        />
        <button onClick={handleApply} className="bg-yellow-500 text-black px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-yellow-400 transition-all">{t.apply}</button>
      </div>
      {status === "success" && <p className="text-[10px] text-green-500 mt-2 font-bold">{t.success}</p>}
      {status === "error" && <p className="text-[10px] text-red-500 mt-2 font-bold">{t.error}</p>}
    </div>
  );
};

const SpinWheel = ({ lang }: { lang: Language }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const t = translations[lang].wheel;
  const handleSpin = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const win = [10, 50, 100, 500, 1000][Math.floor(Math.random() * 5)];
      setResult(win);
      setIsSpinning(false);
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
    }, 2000);
  };
  return (
    <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-3xl text-center">
      <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center justify-center gap-2"><Trophy className="w-4 h-4 text-yellow-500" /> {t.title}</h3>
      <div className={cn("w-24 h-24 mx-auto border-4 border-yellow-500 rounded-full flex items-center justify-center mb-6 relative transition-all duration-[2000ms] ease-in-out", isSpinning && "rotate-[1080deg]")}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-1 h-4 bg-red-500 z-10" />
        <Coins className="w-10 h-10 text-yellow-500" />
      </div>
      <button disabled={isSpinning} onClick={handleSpin} className="w-full bg-yellow-500 text-black py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-yellow-400 transition-all disabled:opacity-50">{isSpinning ? "..." : t.spin}</button>
      {result && <p className="text-xs text-yellow-500 mt-4 font-black">{t.win} {result} {translations[lang].pricing.unit}!</p>}
    </div>
  );
};

const OrderStatus = ({ lang }: { lang: Language }) => {
  const [id, setId] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const t = translations[lang].order;
  const handleCheck = () => {
    if (id.length > 5) setStatus(Math.random() > 0.5 ? t.completed : t.processing);
    else setStatus(t.notFound);
  };
  return (
    <div className="bg-zinc-900/40 border border-zinc-800 p-6 rounded-3xl">
      <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2"><History className="w-4 h-4 text-yellow-500" /> {t.title}</h3>
      <div className="flex gap-2">
        <input 
          type="text" value={id} onChange={(e) => setId(e.target.value)} placeholder={t.placeholder}
          className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white focus:border-yellow-500 outline-none transition-all"
        />
        <button onClick={handleCheck} className="bg-zinc-800 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-700 transition-all">{t.check}</button>
      </div>
      {status && <div className="mt-4 p-3 bg-black/50 rounded-xl border border-zinc-800 flex justify-between items-center"><span className="text-[10px] font-bold text-zinc-500">{t.status}</span><span className={cn("text-xs font-black", status === t.completed ? "text-green-500" : "text-yellow-500")}>{status}</span></div>}
    </div>
  );
};

const ReferralSystem = ({ lang }: { lang: Language }) => {
  const [link, setLink] = useState("");
  const t = translations[lang].referral;
  const generate = () => setLink(`https://popocoin.uz/ref/${Math.random().toString(36).substr(2, 6)}`);
  return (
    <div className="bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/20 p-8 rounded-[32px]">
      <h3 className="text-xl font-black text-white mb-2">{t.title}</h3>
      <p className="text-zinc-400 text-sm mb-6">{t.desc}</p>
      {link ? (
        <div className="flex gap-2 bg-black/50 p-2 rounded-xl border border-zinc-800">
          <input readOnly value={link} className="bg-transparent border-none outline-none text-xs text-zinc-300 flex-1 px-2" />
          <button onClick={() => { navigator.clipboard.writeText(link); alert("Copied!"); }} className="bg-yellow-500 text-black p-2 rounded-lg hover:bg-yellow-400 transition-all"><Copy className="w-4 h-4" /></button>
        </div>
      ) : (
        <button onClick={generate} className="bg-yellow-500 text-black px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-yellow-400 transition-all">{t.generate}</button>
      )}
    </div>
  );
};

const GamerModeToggle = ({ isGamer, onToggle }: { isGamer: boolean, onToggle: () => void }) => (
  <button onClick={onToggle} className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500", isGamer ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.5)]" : "bg-zinc-900 text-zinc-400")}>
    <Palette className="w-6 h-6" />
  </button>
);

const VIPTable = ({ lang }: { lang: Language }) => {
  const t = translations[lang].vip;
  const tiers = [
    { name: t.bronze, coins: "1k+", bonus: "2%", color: "text-orange-500" },
    { name: t.silver, coins: "10k+", bonus: "5%", color: "text-zinc-400" },
    { name: t.gold, coins: "50k+", bonus: "10%", color: "text-yellow-500" },
    { name: t.platinum, coins: "100k+", bonus: "15%", color: "text-blue-400" }
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Tier</th>
            <th className="py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Required</th>
            <th className="py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Bonus</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier, i) => (
            <tr key={i} className="border-b border-zinc-900/50 hover:bg-zinc-900/20 transition-colors">
              <td className={cn("py-4 font-black text-sm", tier.color)}>{tier.name}</td>
              <td className="py-4 text-xs font-bold text-white">{tier.coins}</td>
              <td className="py-4 text-xs font-black text-green-500">+{tier.bonus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const SupportChat = ({ lang }: { lang: Language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: lang === 'uz' ? "Assalomu alaykum! Sizga qanday yordam bera olaman?" : "Hello! How can I help you?" }
  ]);
  const send = () => {
    if (!msg) return;
    setChat(prev => [...prev, { role: 'user', text: msg }]);
    setMsg("");
    setTimeout(() => {
      setChat(prev => [...prev, { role: 'bot', text: lang === 'uz' ? "Adminimiz tez orada siz bilan bog'lanadi." : "Our admin will contact you soon." }]);
    }, 1000);
  };
  return (
    <div className="fixed bottom-24 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="absolute bottom-16 right-0 w-80 h-96 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="p-4 bg-yellow-500 text-black font-black flex justify-between items-center">
              <span>Live Support</span>
              <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
              {chat.map((c, i) => (
                <div key={i} className={cn("max-w-[80%] p-3 rounded-2xl text-xs font-medium", c.role === 'user' ? "bg-yellow-500 text-black ml-auto rounded-tr-none" : "bg-zinc-800 text-white rounded-tl-none")}>{c.text}</div>
              ))}
            </div>
            <div className="p-4 border-t border-zinc-800 flex gap-2">
              <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} className="flex-1 bg-black border border-zinc-800 rounded-xl px-4 py-2 text-xs outline-none focus:border-yellow-500" placeholder="..." />
              <button onClick={send} className="bg-yellow-500 text-black p-2 rounded-xl"><Send className="w-4 h-4" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setIsOpen(!isOpen)} className="w-12 h-12 bg-yellow-500 text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

const NewsTicker = ({ lang }: { lang: Language }) => (
  <div className="bg-yellow-500 text-black py-2 overflow-hidden whitespace-nowrap relative z-[101]">
    <div className="inline-block animate-marquee font-black uppercase text-[10px] tracking-widest">
      🔥 YANGI PAKETLAR QO'SHILDI! • 💎 100,000 TANGAGA 20% CHEGIRMA! • 🚀 TEZKOR YETKAZIB BERISH KAFOLATLANADI! • 🎮 O'YININGIZNI YANGI BOSQICHGA OLIB CHIQING! • 🔥 YANGI PAKETLAR QO'SHILDI! • 💎 100,000 TANGAGA 20% CHEGIRMA!
    </div>
    <style>{`
      @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .animate-marquee { display: inline-block; padding-left: 100%; animation: marquee 30s linear infinite; }
    `}</style>
  </div>
);

const Leaderboard = ({ lang }: { lang: Language }) => {
  const users = [
    { name: "Azizbek_Gamer", coins: "250,000", rank: 1 },
    { name: "Murod_Pro", coins: "180,000", rank: 2 },
    { name: "Jasur_King", coins: "150,000", rank: 3 },
    { name: "Shahzod_99", coins: "120,000", rank: 4 },
    { name: "Lola_Gaming", coins: "100,000", rank: 5 }
  ];
  return (
    <div className="space-y-4">
      {users.map(u => (
        <div key={u.rank} className="flex items-center justify-between p-4 bg-zinc-900/40 border border-zinc-800 rounded-2xl hover:border-yellow-500/30 transition-all">
          <div className="flex items-center gap-4">
            <span className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs", u.rank === 1 ? "bg-yellow-500 text-black" : "bg-zinc-800 text-zinc-500")}>{u.rank}</span>
            <span className="font-bold text-white text-sm">{u.name}</span>
          </div>
          <span className="text-yellow-500 font-black text-xs">{u.coins} 💎</span>
        </div>
      ))}
    </div>
  );
};

const SecurityCheck = ({ lang }: { lang: Language }) => {
  const items = [
    "SSL Shifrlash (256-bit)",
    "Rasmiy To'lov Hamkorlari",
    "24/7 Monitoring",
    "Mijozlar Ma'lumotlari Himoyalangan",
    "Kafolatlangan Yetkazib Berish"
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 p-4 bg-zinc-900/20 border border-zinc-800 rounded-2xl">
          <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center"><Check className="w-3 h-3 text-green-500" /></div>
          <span className="text-xs font-bold text-zinc-300">{item}</span>
        </div>
      ))}
    </div>
  );
};

const LiveTransactionFeed = ({ lang }: { lang: Language }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const t = translations[lang].live;

  useEffect(() => {
    const names = ["Aziz", "Murod", "Jasur", "Lola", "Bekzod", "Sardor", "Diyora", "Nigora"];
    const amounts = ["1,000", "5,000", "10,000", "25,000", "50,000"];
    
    const generate = () => ({
      id: Math.random().toString(36).substr(2, 9),
      user: names[Math.floor(Math.random() * names.length)],
      amount: amounts[Math.floor(Math.random() * amounts.length)],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setTransactions(Array.from({ length: 5 }, generate));
    setLoading(false);

    const interval = setInterval(() => {
      setTransactions(prev => [generate(), ...prev.slice(0, 4)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50 hidden md:flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {loading ? (
          <div className="w-64 h-16 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl animate-pulse" />
        ) : (
          transactions.map((tx) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.9 }}
              className="w-72 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 p-4 rounded-2xl shadow-2xl flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                <Coins className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-0.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.tag}</span>
                  <span className="text-[9px] font-bold text-zinc-600">{tx.time}</span>
                </div>
                <p className="text-xs font-bold text-white leading-tight">
                  <span className="text-yellow-500">{tx.user}</span> {t.action} <span className="text-white">{tx.amount}</span>
                </p>
              </div>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
};

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{count.toLocaleString()}{suffix}</span>;
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group p-8 sm:p-10 rounded-[32px] sm:rounded-[40px] bg-zinc-900/30 border border-zinc-800/50 hover:border-yellow-500/30 transition-all duration-500 relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-yellow-500/10 transition-all" />
    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-yellow-500/10 rounded-2xl sm:rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-yellow-500" />
    </div>
    <h3 className="text-xl sm:text-2xl font-black text-white mb-4 tracking-tight">{title}</h3>
    <p className="text-zinc-500 text-sm sm:text-base leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const PricingCard = ({ amount, price, popular = false, lang }: { amount: string; price: string; popular?: boolean; lang: Language }) => {
  const t = translations[lang].pricing;
  const handleBuy = () => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#EAB308', '#FFFFFF', '#000000'] });
    window.open("https://t.me/Popocoin_Admin", "_blank");
  };
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn(
        "relative p-8 sm:p-10 rounded-[40px] border transition-all duration-500 flex flex-col h-full",
        popular ? "bg-zinc-900 border-yellow-500/50 shadow-[0_0_40px_rgba(234,179,8,0.1)]" : "bg-zinc-900/30 border-zinc-800/50 hover:border-zinc-700"
      )}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
          {t.popular}
        </div>
      )}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center"><Coins className="w-5 h-5 text-yellow-500" /></div>
          <span className="text-zinc-500 font-black uppercase tracking-widest text-[10px]">{t.unit}</span>
        </div>
        <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-2">{amount}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-black text-yellow-500">{price}</span>
          <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{t.currency}</span>
        </div>
      </div>
      <div className="space-y-4 mb-10 flex-1">
        {t.features.map((f, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0"><CheckCircle2 className="w-3 h-3 text-green-500" /></div>
            <span className="text-zinc-400 text-xs sm:text-sm font-medium">{f}</span>
          </div>
        ))}
      </div>
      <button 
        onClick={handleBuy}
        className={cn(
          "w-full py-5 sm:py-6 rounded-2xl sm:rounded-3xl font-black text-xs sm:text-sm uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3",
          popular ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-zinc-800 text-white hover:bg-zinc-700"
        )}
      >
        {t.buy} <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

const FAQSection = ({ lang }: { lang: Language }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");
  const t = translations[lang].faq;
  
  const filteredItems = t.items.filter(item => 
    item.q.toLowerCase().includes(search.toLowerCase()) || 
    item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative mb-12">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
        <input 
          type="text" 
          placeholder={t.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-[24px] py-5 pl-16 pr-6 text-sm text-white focus:border-yellow-500 outline-none transition-all placeholder:text-zinc-600"
        />
      </div>
      <div className="space-y-4">
        {filteredItems.map((item, i) => (
          <motion.div 
            key={i}
            initial={false}
            className={cn(
              "border rounded-[24px] sm:rounded-[32px] overflow-hidden transition-all duration-500",
              openIndex === i ? "bg-zinc-900 border-zinc-700" : "bg-zinc-900/30 border-zinc-800/50 hover:border-zinc-700"
            )}
          >
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between text-left"
            >
              <span className="text-base sm:text-lg font-black text-white pr-8 tracking-tight">{item.q}</span>
              <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-zinc-800 flex items-center justify-center transition-transform duration-500 flex-shrink-0", openIndex === i && "rotate-180")}>
                <ChevronDown className="w-5 h-5 text-zinc-400" />
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <div className="px-6 sm:px-10 pb-8 sm:pb-10 text-zinc-500 text-sm sm:text-base leading-relaxed font-medium">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const DiscountTimer = ({ lang }: { lang: Language }) => {
  const [timeLeft, setTimeLeft] = useState({ h: 24, m: 0, s: 0 });
  const t = translations[lang].timer;

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      const diff = end.getTime() - now.getTime();
      setTimeLeft({
        h: Math.floor(diff / (1000 * 60 * 60)),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">{t.title}</span>
      <div className="flex gap-2 sm:gap-4">
        {[
          { v: timeLeft.h, l: t.hours },
          { v: timeLeft.m, l: t.mins },
          { v: timeLeft.s, l: t.secs }
        ].map((unit, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="bg-zinc-900 border border-zinc-800 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-black text-yellow-500 shadow-xl">
              {unit.v.toString().padStart(2, '0')}
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest text-zinc-600 mt-2">{unit.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CoinCalculator = ({ lang }: { lang: Language }) => {
  const [amount, setAmount] = useState<number>(1000);
  const t = translations[lang].calc;
  const price = amount * 15;

  return (
    <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-[32px] sm:rounded-[40px] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
      <h3 className="text-xl sm:text-2xl font-black text-white mb-8 flex items-center gap-3"><Calculator className="w-6 h-6 text-yellow-500" /> {t.title}</h3>
      <div className="space-y-6">
        <div>
          <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-3 block">{t.input}</label>
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 text-lg font-black text-white focus:border-yellow-500 outline-none transition-all"
            />
            <Coins className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-700" />
          </div>
        </div>
        <div className="p-6 bg-black/50 rounded-2xl border border-zinc-800/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-zinc-500">{t.result}</span>
            <span className="text-[10px] font-black text-yellow-500/50 uppercase tracking-widest">{t.info}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{price.toLocaleString()}</span>
            <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{translations[lang].pricing.currency}</span>
          </div>
        </div>
        <button 
          onClick={() => window.open("https://t.me/Popocoin_Admin", "_blank")}
          className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/10"
        >
          {translations[lang].pricing.buy}
        </button>
      </div>
    </div>
  );
};

const Testimonials = ({ lang }: { lang: Language }) => {
  const t = translations[lang].testimonials;
  const reviews: Testimonial[] = [
    { id: 1, name: "Azizbek", text: lang === 'uz' ? "Juda tez yetkazib berishdi, rahmat!" : "Very fast delivery, thanks!", rating: 5, avatar: "https://i.pravatar.cc/100?u=1" },
    { id: 2, name: "Murod", text: lang === 'uz' ? "Narxlari juda hamyonbop ekan." : "Prices are very affordable.", rating: 5, avatar: "https://i.pravatar.cc/100?u=2" },
    { id: 3, name: "Lola", text: lang === 'uz' ? "Adminlar juda xushmuomala." : "Admins are very polite.", rating: 5, avatar: "https://i.pravatar.cc/100?u=3" }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 z-10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-black uppercase tracking-[0.3em] text-[10px] text-yellow-500 mb-4 block">{t.tag}</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter">{t.title}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-[32px] hover:border-yellow-500/30 transition-all">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: rev.rating }).map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />)}
              </div>
              <p className="text-zinc-400 text-sm mb-8 leading-relaxed italic">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full border border-zinc-800" referrerPolicy="no-referrer" />
                <span className="font-bold text-white text-sm">{rev.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('lang') as Language) || 'uz');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGamer, setIsGamer] = useState(false);
  const [email, setEmail] = useState("");
  const t = translations[lang];

  useEffect(() => { localStorage.setItem('lang', lang); }, [lang]);
  useEffect(() => {
    const handleVisibility = () => { document.title = document.hidden ? "Sizni kutyapmiz! 💎" : "PopoCoin Uz - Official Center"; };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const copyToClipboard = (text: string) => { navigator.clipboard.writeText(text); alert("Nusxalandi!"); };

  return (
    <div className={cn("min-h-screen text-zinc-100 font-sans selection:bg-yellow-500/30 overflow-x-hidden custom-scrollbar transition-colors duration-1000", isGamer ? "bg-[#0a001a]" : "bg-[#050505]")}>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: ${isGamer ? '#9333ea' : '#EAB308'}; border-radius: 10px; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>
      
      <ScrollProgress />
      <BackToTop />
      <SupportChat lang={lang} />
      <NewsTicker lang={lang} />
      <LiveTransactionFeed lang={lang} />

      {/* Premium Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={cn("absolute top-[-10%] left-[-10%] w-[60%] h-[60%] blur-[160px] rounded-full opacity-50 transition-colors duration-1000", isGamer ? "bg-purple-600/20" : "bg-yellow-500/10")} />
        <div className={cn("absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[160px] rounded-full opacity-30 transition-colors duration-1000", isGamer ? "bg-blue-600/20" : "bg-blue-600/5")} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-[100] border-b border-zinc-800/50 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 sm:h-24 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4 group cursor-pointer">
            <div className="relative">
              <div className={cn("absolute inset-0 blur-lg opacity-20 group-hover:opacity-40 transition-all", isGamer ? "bg-purple-500" : "bg-yellow-500")} />
              <div className={cn("relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-black text-xl sm:text-2xl shadow-xl transform group-hover:rotate-6 transition-all", isGamer ? "bg-gradient-to-br from-purple-400 to-purple-600" : "bg-gradient-to-br from-yellow-400 to-yellow-600")}>P</div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black tracking-tighter leading-none">PopoCoin <span className={isGamer ? "text-purple-500" : "text-yellow-500"}>Uz</span></span>
              <span className="text-[9px] sm:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em] mt-1">Official Center</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400">
            <a href="#features" className="hover:text-yellow-500 transition-colors">{t.nav.features}</a>
            <a href="#pricing" className="hover:text-yellow-500 transition-colors">{t.nav.pricing}</a>
            <a href="#faq" className="hover:text-yellow-500 transition-colors">{t.nav.faq}</a>
            <a href="#payments" className="hover:text-yellow-500 transition-colors">{t.nav.payments}</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <GamerModeToggle isGamer={isGamer} onToggle={() => setIsGamer(!isGamer)} />
            <div className="relative group/lang">
              <button className="flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-zinc-800 transition-all">
                <Languages className={cn("w-4 h-4", isGamer ? "text-purple-500" : "text-yellow-500")} />
                <span className="hidden sm:inline">{lang}</span>
              </button>
              <div className="absolute top-full right-0 mt-2 w-24 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden opacity-0 invisible group-hover/lang:opacity-100 group-hover/lang:visible transition-all z-50">
                {(['uz', 'ru', 'en'] as Language[]).map(l => (
                  <button key={l} onClick={() => setLang(l)} className={cn("w-full px-4 py-3 text-[10px] font-black uppercase tracking-widest text-left hover:bg-yellow-500 hover:text-black transition-colors", lang === l ? "text-yellow-500" : "text-zinc-400")}>{l}</button>
                ))}
              </div>
            </div>
            <a href="https://t.me/Popocoin_Admin" className={cn("hidden sm:flex text-black px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg", isGamer ? "bg-purple-500 hover:bg-purple-400 shadow-purple-500/10" : "bg-yellow-500 hover:bg-yellow-400 shadow-yellow-500/10")}>{t.nav.contact}</a>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden w-10 h-10 flex items-center justify-center bg-zinc-900 border border-zinc-800 rounded-xl">{isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 sm:pt-24 pb-24 sm:pb-40 px-4 sm:px-6 z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <div className="flex flex-col items-center gap-6 mb-10">
              <SystemStatus lang={lang} />
              <DiscountTimer lang={lang} />
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 sm:mb-10 leading-[1.1] sm:leading-[0.95] max-w-4xl">
              {t.hero.title} <br />
              <span className={cn("text-transparent bg-clip-text bg-gradient-to-r transition-all duration-1000", isGamer ? "from-purple-300 via-purple-500 to-purple-700" : "from-yellow-300 via-yellow-500 to-yellow-700")}>{t.hero.subtitle}</span>
            </h1>
            <p className="max-w-2xl mx-auto text-zinc-400 text-base sm:text-lg md:text-xl mb-10 sm:mb-14 leading-relaxed font-medium px-4">{t.hero.desc}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
              <a href="#pricing" className={cn("group w-full sm:w-auto text-black px-8 sm:px-12 py-5 sm:py-6 rounded-[24px] sm:rounded-[28px] font-black text-base sm:text-lg transition-all flex items-center justify-center gap-4 shadow-2xl", isGamer ? "bg-purple-500 hover:bg-purple-400 shadow-purple-500/20" : "bg-yellow-500 hover:bg-yellow-400 shadow-yellow-500/20")}>{t.hero.cta} <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" /></a>
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex gap-0.5 mb-0.5">{[1,2,3,4,5].map(i => <Star key={i} className={cn("w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current", isGamer ? "text-purple-500" : "text-yellow-500")} />)}</div>
                  <p className="text-[9px] sm:text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{t.hero.customers}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 border-y border-zinc-800/50 bg-zinc-900/10 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {[
              { label: t.stats.sold, value: 1250000, suffix: "+", icon: Coins },
              { label: t.stats.happy, value: 5400, suffix: "+", icon: Users },
              { label: t.stats.time, value: 7, suffix: " min", icon: Zap },
              { label: t.stats.secure, value: 12000, suffix: "+", icon: ShieldCheck }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4", isGamer ? "bg-purple-500/10" : "bg-yellow-500/10")}><stat.icon className={cn("w-5 h-5 sm:w-6 sm:h-6", isGamer ? "text-purple-500" : "text-yellow-500")} /></div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1"><Counter value={stat.value} suffix={stat.suffix} /></div>
                <p className="text-[8px] sm:text-[10px] font-black text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-24 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SpinWheel lang={lang} />
          <div className="space-y-8">
            <PromoCode lang={lang} />
            <OrderStatus lang={lang} />
          </div>
          <CoinCalculator lang={lang} />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 sm:py-32 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
            <div className="max-w-2xl">
              <span className={cn("font-black uppercase tracking-[0.3em] text-[10px] mb-4 block", isGamer ? "text-purple-500" : "text-yellow-500")}>{t.features.tag}</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight sm:leading-none">{t.features.title}</h2>
            </div>
            <p className="text-zinc-500 max-w-sm font-medium leading-relaxed">{t.features.desc}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard icon={Zap} title={t.features.f1.t} description={t.features.f1.d} />
            <FeatureCard icon={Lock} title={t.features.f2.t} description={t.features.f2.d} />
            <FeatureCard icon={Award} title={t.features.f3.t} description={t.features.f3.d} />
          </div>
        </div>
      </section>

      {/* VIP & Referral */}
      <section className="py-24 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-zinc-900/40 border border-zinc-800 p-10 rounded-[40px]">
            <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3"><Award className="w-6 h-6 text-yellow-500" /> {t.vip.title}</h3>
            <VIPTable lang={lang} />
          </div>
          <ReferralSystem lang={lang} />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 sm:py-32 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 sm:mb-24">
            <span className={cn("font-black uppercase tracking-[0.3em] text-[10px] mb-4 block", isGamer ? "text-purple-500" : "text-yellow-500")}>{t.pricing.tag}</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter">{t.pricing.title}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <PricingCard amount="1,000" price="15,000" lang={lang} />
            <PricingCard amount="5,000" price="70,000" popular={true} lang={lang} />
            <PricingCard amount="10,000" price="130,000" lang={lang} />
          </div>
        </div>
      </section>

      {/* Leaderboard & Security */}
      <section className="py-24 px-4 sm:px-6 z-10 relative bg-zinc-950/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-3"><Trophy className="w-6 h-6 text-yellow-500" /> Leaderboard</h3>
            <Leaderboard lang={lang} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-3"><ShieldCheck className="w-6 h-6 text-yellow-500" /> Security First</h3>
            <SecurityCheck lang={lang} />
            <div className="mt-12 p-8 bg-yellow-500/5 border border-yellow-500/20 rounded-[32px]">
              <p className="text-sm text-zinc-400 leading-relaxed italic">"Bizning tizimimiz har bir tranzaksiyani 3 bosqichli tekshiruvdan o'tkazadi. Sizning xavfsizligingiz - bizning ustuvor vazifamizdir."</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800" />
                <div>
                  <p className="text-xs font-black text-white">PopoCoin Security Team</p>
                  <p className="text-[10px] text-zinc-500 uppercase font-bold">Verified Center</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials lang={lang} />

      {/* FAQ Section */}
      <section id="faq" className="py-24 sm:py-32 px-4 sm:px-6 z-10 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <span className={cn("font-black uppercase tracking-[0.3em] text-[10px] mb-4 block", isGamer ? "text-purple-500" : "text-yellow-500")}>{t.faq.tag}</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter">{t.faq.title}</h2>
          </div>
          <FAQSection lang={lang} />
        </div>
      </section>

      {/* Payment Methods */}
      <section id="payments" className="py-24 sm:py-32 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-zinc-900/50 to-black border border-zinc-800/50 rounded-[40px] sm:rounded-[60px] p-8 sm:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-500/10 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-8 sm:mb-10"><CreditCard className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-500" /></div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 sm:mb-8">{t.payments.title}</h2>
            <p className="text-zinc-400 mb-12 sm:text-lg leading-relaxed max-w-2xl mx-auto">{t.payments.desc}</p>
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-20">
              {[{ name: "Uzcard", color: "text-blue-500" }, { name: "Humo", color: "text-orange-500" }, { name: "Visa", color: "text-blue-400" }, { name: "Mastercard", color: "text-red-500" }].map((pay, i) => (
                <div key={i} className="group cursor-default">
                  <div className={`text-2xl sm:text-3xl md:text-5xl font-black ${pay.color} opacity-40 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center`}>{pay.name}<div className="w-0 group-hover:w-full h-1 bg-current transition-all duration-500 mt-2" /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 sm:py-20 px-4 sm:px-6 border-t border-zinc-800/50 z-10 relative bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mb-16 sm:mb-20">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-4 mb-6 sm:mb-8">
                <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center font-black text-black text-xl sm:text-2xl", isGamer ? "bg-purple-500" : "bg-yellow-500")}>P</div>
                <span className="text-xl sm:text-2xl font-black tracking-tighter">PopoCoin <span className={isGamer ? "text-purple-500" : "text-yellow-500"}>Uz</span></span>
              </div>
              <p className="text-zinc-500 max-w-sm leading-relaxed mb-8">{t.footer.desc}</p>
              <div className="flex items-center gap-4">
                <button onClick={() => copyToClipboard("@Popocoin_Admin")} className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-zinc-900 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all"><Copy className="w-5 h-5 sm:w-6 sm:h-6" /></button>
                <a href="https://t.me/poppocoin_uz" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-zinc-900 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all"><MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" /></a>
                <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-zinc-900 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all"><Globe className="w-5 h-5 sm:w-6 sm:h-6" /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-6 sm:mb-8">{t.footer.links}</h4>
              <ul className="space-y-4 text-sm text-zinc-500 font-bold">
                <li><a href="#features" className="hover:text-yellow-500 transition-colors">{t.nav.features}</a></li>
                <li><a href="#pricing" className="hover:text-yellow-500 transition-colors">{t.nav.pricing}</a></li>
                <li><a href="#faq" className="hover:text-yellow-500 transition-colors">{t.nav.faq}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-6 sm:mb-8">{t.footer.subscribe}</h4>
              <div className="flex gap-2">
                <input type="email" placeholder={t.footer.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-xs focus:border-yellow-500 outline-none w-full" />
                <button className="bg-yellow-500 text-black p-2 rounded-xl hover:bg-yellow-400 transition-all"><Mail className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
          <div className="pt-10 sm:pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-600 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-center">{t.footer.rights}</p>
            <div className="flex items-center gap-6 sm:gap-8 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">
              <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
              <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
              <button onClick={() => copyToClipboard(window.location.href)} className="flex items-center gap-2 hover:text-white transition-colors"><Share2 className="w-3 h-3" /> Share</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
