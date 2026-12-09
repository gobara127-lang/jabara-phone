import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, CreditCard, Flame, RotateCcw, ShieldCheck, Sparkles, Star, Truck, Zap } from "lucide-react";
import { getAllProducts } from "@/lib/db-catalog";
import { formatSDG } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";
import Stars from "@/components/Stars";
import Newsletter from "@/components/Newsletter";

export const dynamic = "force-dynamic";

/* ==========================================================================
   ✏️ عدّل من هنا فقط — كل نصوص ووعود المتجر في هذا القسم
   لا تكتب إلا ما ستلتزم به فعلاً أمام العملاء.
   ========================================================================== */

const SITE = {
  name: "جبارة فون",
  badge: "", // مثال: "تشكيلة 2025 وصلت حديثاً" — اتركه فارغاً لإخفائه
  titleLine1: "أحدث الهواتف العالمية",
  titleLine2: "بين يديك الآن",
  intro:
    "تسوّق أحدث الهواتف من آبل وسامسونج وشاومي وغيرها، واطلب من بيتك مع شحن لولايات السودان.",
  // رقم الهاتف كما يظهر للعملاء
  phone: "0912703131",
  // رقم واتساب بالصيغة الدولية بدون + (السودان = 249 ثم الرقم بدون الصفر الأول)
  whatsapp: "249912703131",
  // رقم حساب بنكك للتحويل
  bankak: "1870088",
  // اسم صاحب الحساب كما يظهر في بنكك (يُفضّل إضافته ليتأكد العميل قبل التحويل)
  bankakName: "جباره العبيد حمدالنيل",
};

// وعود المتجر (تظهر في قسم "لماذا نحن" وفي الصفحة). احذف أي عنصر لا تلتزم به.
const PERKS = [
  { icon: ShieldCheck, t: "ضمان على الأجهزة", d: "اكتب هنا مدة الضمان وجهته بدقة" },
  { icon: Truck, t: "شحن لجميع الولايات", d: "اكتب هنا مدة الشحن الفعلية وتكلفته" },
  { icon: RotateCcw, t: "سياسة الإرجاع", d: "اكتب هنا شروط الإرجاع والمدة" },
  { icon: CreditCard, t: "الدفع عبر بنكك", d: "تحويل بنكي أو الدفع عند الاستلام" },
];

// إحصائيات المتجر: أضف أرقاماً حقيقية فقط. اتركها فارغة [] لإخفاء القسم.
const STATS: { n: string; l: string }[] = [
  // { n: "250+", l: "طلب مكتمل" },
];

// آراء العملاء: أضف آراء حقيقية بموافقة أصحابها فقط. اتركها فارغة [] لإخفاء القسم.
const TESTIMONIALS: { name: string; city: string; text: string; rating: number }[] = [
  // { name: "الاسم", city: "المدينة", text: "نص الرأي", rating: 5 },
];

// بانر العرض: فعّله فقط عند وجود عرض حقيقي.
const OFFER = {
  enabled: false,
  tag: "عرض محدود",
  title: "اكتب عنوان العرض هنا",
  text: "اكتب تفاصيل العرض وشروطه وتاريخ انتهائه.",
  link: "/shop",
  cta: "اغتنم العرض",
  img: "https://images.pexels.com/photos/19582386/pexels-photo-19582386.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

const COLLECTIONS = [
  {
    id: "flagship",
    title: "الرائدة",
    desc: "أقوى الهواتف في العالم",
    img: "https://images.pexels.com/photos/14168781/pexels-photo-14168781.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "camera",
    title: "كاميرا احترافية",
    desc: "هواتف بكاميرات متقدمة",
    img: "https://images.pexels.com/photos/5243203/pexels-photo-5243203.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "budget",
    title: "اقتصادية ذكية",
    desc: "أداء جيد بسعر أقل",
    img: "https://images.pexels.com/photos/33210189/pexels-photo-33210189.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

// الهاتف الذي يظهر في أعلى الصفحة (slug). إن لم يوجد يُستخدم أول هاتف.
const HERO_SLUG = "iphone-16-pro-max";

const BRAND_STRIP = ["Apple", "Samsung", "Xiaomi", "Google", "OnePlus", "Honor", "Oppo", "Nothing", "Realme", "Vivo"];

/* ==========================================================================
   الكود — لا تحتاج لتعديله عادةً
   ========================================================================== */

export default async function HomePage() {
  const products = await getAllProducts();

  const featured = products.filter((p) => p.featured).slice(0, 8);
  const hero = products.find((p) => p.slug === HERO_SLUG) ?? products[0];
  const best = [...products].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0)).slice(0, 4);

  // أقل سعر في كل تشكيلة، يُحسب من قاعدة البيانات تلقائياً
  const fromPrice = (id: string) => {
    const prices = products.filter((p) => p.category === id).map((p) => p.price);
    return prices.length ? `من ${formatSDG(Math.min(...prices))}` : "";
  };

  // قاعدة البيانات فارغة: رسالة واضحة بدل انهيار الصفحة
  if (!products.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center">
        <h1 className="font-display text-3xl font-black">المتجر قيد التجهيز</h1>
        <p className="mt-4 text-[#9a9aad]">لم تُضف منتجات بعد. أضف الهواتف من قاعدة البيانات وسيظهر المتجر هنا تلقائياً.</p>
      </div>
    );
  }

  const waLink = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : "";

  return (
    <div>
      {/* HERO */}
      <section className="hero-glow relative overflow-hidden">
        <div className="grid-pattern absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-20 lg:pb-28">
          <div>
            {SITE.badge && (
              <span className="reveal inline-flex items-center gap-2 rounded-full border border-[#f2b33d]/40 bg-[#f2b33d]/10 px-4 py-1.5 text-xs font-black text-[#f2b33d]">
                <Sparkles size={14} />
                {SITE.badge}
              </span>
            )}
            <h1 className="reveal reveal-1 font-display mt-6 text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.12] font-black tracking-tight">
              {SITE.titleLine1}
              <br />
              <span className="text-gold-grad">{SITE.titleLine2}</span>
            </h1>
            <p className="reveal reveal-2 mt-5 max-w-xl text-base leading-8 text-[#b8b4a8] sm:text-lg">
              <strong className="text-[#f7f3ea]">{SITE.name}</strong> — {SITE.intro}
            </p>
            <div className="reveal reveal-3 mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="gold-btn flex items-center gap-2 rounded-full px-7 py-3.5 font-black">
                تسوق الآن
                <ArrowLeft size={18} />
              </Link>
              <Link href="/shop?sort=popular" className="ghost-btn flex items-center gap-2 rounded-full border border-[#23232f] px-7 py-3.5 font-bold">
                <Flame size={18} />
                الأكثر مبيعاً
              </Link>
              {waLink && (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="ghost-btn flex items-center gap-2 rounded-full border border-[#23232f] px-7 py-3.5 font-bold">
                  تواصل عبر واتساب
                </a>
              )}
              {SITE.phone && (
                <a href={`tel:${SITE.phone}`} className="ghost-btn flex items-center gap-2 rounded-full border border-[#23232f] px-7 py-3.5 font-bold" dir="ltr">
                  {SITE.phone}
                </a>
              )}
            </div>
            {STATS.length > 0 && (
              <div className="reveal reveal-4 mt-10 flex flex-wrap gap-8">
                {STATS.map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-2xl font-black text-[#f2b33d]">{s.n}</p>
                    <p className="mt-0.5 text-xs font-bold text-[#9a9aad]">{s.l}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {hero && (
            <div className="reveal reveal-2 relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#f2b33d]/25 via-transparent to-[#7c3aed]/20 blur-2xl" />
              <Link href={`/product/${hero.slug}`} className="float-y relative block overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl shadow-black/60">
                {hero.images?.[0] && (
                  <Image src={hero.images[0]} alt={hero.nameAr} width={940} height={650} className="aspect-[4/3.4] w-full object-cover" priority />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-3">
                  <div>
                    {hero.badge && <p className="text-xs font-bold text-[#f2b33d]">{hero.badge}</p>}
                    <p className="font-display mt-1 text-xl font-black">{hero.nameAr}</p>
                    {hero.reviewsCount > 0 && (
                      <p className="mt-1 flex items-center gap-2 text-sm">
                        <Stars rating={hero.rating} size={13} />
                        <span className="font-bold">{hero.rating}</span>
                        <span className="text-[#b8b4a8]">({hero.reviewsCount} تقييم)</span>
                      </p>
                    )}
                  </div>
                  <div className="rounded-2xl bg-[#f2b33d] px-4 py-2.5 text-center text-[#07070c]">
                    <p className="font-display text-lg leading-none font-black">{formatSDG(hero.price)}</p>
                    {hero.oldPrice && <p className="mt-1 text-[11px] font-bold line-through opacity-70">{formatSDG(hero.oldPrice)}</p>}
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="overflow-hidden border-y border-[#23232f] bg-[#0a0a11] py-5" dir="ltr">
        <div className="marquee-track flex w-max items-center gap-14 px-7">
          {[...BRAND_STRIP, ...BRAND_STRIP].map((b, i) => (
            <span key={i} className="font-display flex items-center gap-14 text-lg font-black tracking-[0.25em] whitespace-nowrap text-[#4a4a5e]">
              {b}
              <Star size={12} className="fill-[#f2b33d] text-[#f2b33d]" />
            </span>
          ))}
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black tracking-wide text-[#f2b33d]">تشكيلات مميزة</p>
            <h2 className="font-display mt-2 text-3xl font-black sm:text-4xl">تسوق حسب ما يناسبك</h2>
          </div>
          <Link href="/shop" className="ghost-btn flex items-center gap-2 rounded-full border border-[#23232f] px-5 py-2.5 text-sm font-bold">
            عرض الكل
            <ArrowLeft size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {COLLECTIONS.map((c, i) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.id}`}
              className="card-hover reveal group relative overflow-hidden rounded-3xl border border-[#23232f]"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative aspect-[4/3]">
                <Image src={c.img} alt={c.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="card-img object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute right-5 bottom-5 left-5">
                  {fromPrice(c.id) && <p className="text-xs font-black text-[#f2b33d]">{fromPrice(c.id)}</p>}
                  <h3 className="font-display mt-1 text-2xl font-black">{c.title}</h3>
                  <p className="mt-1 text-sm text-[#d8d4c8]">{c.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black backdrop-blur transition group-hover:bg-[#f2b33d] group-hover:text-[#07070c]">
                    تسوق المجموعة
                    <ArrowLeft size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="border-y border-[#23232f] bg-[#0a0a11]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="text-center">
              <p className="text-sm font-black tracking-wide text-[#f2b33d]">مختارات {SITE.name}</p>
              <h2 className="font-display mt-2 text-3xl font-black sm:text-4xl">هواتف مميزة هذا الموسم</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/shop" className="gold-btn inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-black">
                عرض جميع الهواتف
                <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* PERKS + OFFER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        {PERKS.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((f, i) => (
              <div key={f.t} className="reveal rounded-3xl border border-[#23232f] bg-[#12121d] p-6" style={{ animationDelay: `${i * 0.08}s` }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f2b33d]/12 text-[#f2b33d]">
                  <f.icon size={24} />
                </span>
                <h3 className="font-display mt-4 font-extrabold">{f.t}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#9a9aad]">{f.d}</p>
              </div>
            ))}
          </div>
        )}

        {SITE.bankak && (
          <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#f2b33d]/30 bg-[#12121d] p-6">
            <div>
              <h3 className="font-display font-extrabold">الدفع عبر بنكك</h3>
              <p className="mt-1.5 text-sm leading-6 text-[#9a9aad]">
                حوّل المبلغ إلى الحساب التالي ثم أرسل إشعار التحويل عبر واتساب{SITE.bankakName ? ` (باسم: ${SITE.bankakName})` : ""}.
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-[#9a9aad]">رقم الحساب</p>
              <p className="font-display mt-1 text-2xl font-black tracking-wider text-[#f2b33d] select-all" dir="ltr">{SITE.bankak}</p>
            </div>
          </div>
        )}

        {OFFER.enabled && (
          <div className="reveal relative mt-16 overflow-hidden rounded-[2.5rem] border border-[#f2b33d]/25">
            <Image src={OFFER.img} alt={OFFER.title} fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-[#07070c]/95 via-[#07070c]/70 to-[#07070c]/30" />
            <div className="relative max-w-xl p-8 sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e5484d] px-3.5 py-1.5 text-xs font-black text-white">
                <Zap size={14} />
                {OFFER.tag}
              </span>
              <h3 className="font-display mt-4 text-3xl font-black leading-tight sm:text-4xl">{OFFER.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#d8d4c8]">{OFFER.text}</p>
              <Link href={OFFER.link} className="gold-btn mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-black">
                {OFFER.cta}
                <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* BEST SELLERS */}
      {best.length > 0 && (
        <section className="border-y border-[#23232f] bg-[#0a0a11]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-sm font-black tracking-wide text-[#f2b33d]">
                  <Flame size={16} />
                  الأكثر مبيعاً
                </p>
                <h2 className="font-display mt-2 text-3xl font-black sm:text-4xl">الأكثر طلباً</h2>
              </div>
              <Link href="/shop?sort=popular" className="ghost-btn flex items-center gap-2 rounded-full border border-[#23232f] px-5 py-2.5 text-sm font-bold">
                عرض الكل
                <ArrowLeft size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {best.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS (تظهر فقط إذا أضفت آراء حقيقية) */}
      {TESTIMONIALS.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-black sm:text-4xl">آراء العملاء</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.name} className="reveal rounded-3xl border border-[#23232f] bg-[#12121d] p-7" style={{ animationDelay: `${i * 0.1}s` }}>
                <Stars rating={t.rating} size={16} />
                <blockquote className="mt-4 text-[15px] leading-8 text-[#d8d4c8]">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="font-display grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#f2b33d] to-[#e07b2a] text-sm font-black text-[#07070c]">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold">{t.name}</span>
                    <span className="flex items-center gap-1 text-xs text-[#9a9aad]">
                      {t.city}
                      <BadgeCheck size={13} className="text-emerald-400" />
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  );
}
