import { useMemo, useState } from "react";
import "./Blog.css";

const categories = [
  { id: "all", label: "همه مطالب" },
  { id: "acne", label: "آکنه و جوش" },
  { id: "routine", label: "روتین مراقبتی" },
  { id: "ingredients", label: "ترکیبات پوستی" },
  { id: "basics", label: "شناخت پوست" },
];

const articles = [
{
  id: 1,
  category: "acne",
  categoryLabel: "آکنه و جوش",
  title: "راهنمای جامع شناخت و درمان انواع جوش صورت",
  excerpt: "...",
  readTime: "۸ دقیقه مطالعه",
  date: "آموزش مراقبت از پوست",
  tone: "blue",
  symbol: "✧",
  image: "/assets/blog/acne.png",
},
  {
    id: 2,
    category: "routine",
    categoryLabel: "روتین مراقبتی",
    title: "۵ اشتباه رایج که پوست چرب شما را بدتر می‌کند!",
    excerpt: "گاهی عادت‌های به‌ظاهر مفید می‌توانند چربی و حساسیت پوست را بیشتر کنند.",
    readTime: "۶ دقیقه مطالعه",
    date: "راهنمای روتین",
    image: "/assets/blog/oily-skin.png",
  },
  {
    id: 3,
    category: "ingredients",
    categoryLabel: "ترکیبات پوستی",
    title: "۳ ترکیب مؤثر برای مراقبت از پوست چرب",
    excerpt: "با چند ترکیب پرکاربرد و نقش آن‌ها در مراقبت از پوست آشنا شوید.",
    readTime: "۵ دقیقه مطالعه",
    date: "دانش ترکیبات",
    image: "/assets/blog/skincare-ingredients.png",
  },
  {
    id: 4,
    category: "routine",
    categoryLabel: "روتین مراقبتی",
    title: "راهنمای کامل روتین پوست چرب؛ صبح و شب",
    excerpt: "یک برنامه ساده و قابل اجرا برای پاک‌سازی، آبرسانی و محافظت روزانه از پوست چرب.",
    readTime: "۷ دقیقه مطالعه",
    date: "مراقبت روزانه",
    image: "/assets/blog/skincare-routine.png",
  },
  {
    id: 5,
    category: "basics",
    categoryLabel: "شناخت پوست",
    title: "چطور نوع پوست خود را دقیق‌تر تشخیص دهیم؟",
    excerpt:
      "شناخت نوع پوست، اولین قدم برای انتخاب محصولات و ساختن یک روتین مراقبتی مناسب است.",
    readTime: "۴ دقیقه مطالعه",
    date: "مبانی شناخت پوست",
    tone: "pink",
    image: "/assets/blog/skin-type.png",
  },
  {
    id: 6,
    category: "basics",
    categoryLabel: "شناخت پوست",
    title: "پوست خشک با پوست کم‌آب چه تفاوتی دارد؟",
    excerpt: "خشکی و کم‌آبی پوست یکسان نیستند. نشانه‌های هرکدام را بشناسید.",
    readTime: "۵ دقیقه مطالعه",
    date: "دانش پوست",
    image: "/assets/blog/dry-vs-dehydrated.png",
  },
];

const articleBody = {
  1: [
    "جوش صورت می‌تواند شکل‌های متفاوتی داشته باشد و همیشه یک علت مشخص ندارد. شناخت نوع جوش و شرایط پوست کمک می‌کند مراقبت مناسب‌تری انتخاب کنید.",
    "در روتین مراقبت از پوست، پاک‌سازی ملایم، استفاده از محصولات متناسب با نوع پوست و پرهیز از دست‌کاری جوش‌ها اهمیت دارد.",
    "اگر جوش‌ها شدید، دردناک یا ماندگار هستند، بهتر است برای بررسی و درمان با متخصص پوست مشورت کنید.",
  ],
  2: [
    "پوست چرب هم به آبرسانی نیاز دارد. حذف کامل مرطوب‌کننده یا شست‌وشوی بیش از اندازه ممکن است تعادل طبیعی پوست را مختل کند.",
    "از شوینده ملایم استفاده کنید، محصولات را متناسب با نیاز پوست انتخاب کنید و برای کنترل چربی سراغ راهکارهای خشن و تحریک‌کننده نروید.",
    "واکنش پوست افراد متفاوت است؛ هر محصول جدید را با احتیاط و به‌تدریج وارد روتین کنید.",
  ],
  3: [
    "ترکیبات فعال می‌توانند در بهبود ظاهر و مراقبت از پوست نقش داشته باشند؛ اما انتخاب آن‌ها باید با نوع پوست و نیازهای فرد هماهنگ باشد.",
    "نیاسینامید، سالیسیلیک اسید و زینک از ترکیباتی هستند که در محصولات مخصوص پوست چرب دیده می‌شوند. غلظت، فرمولاسیون و نحوه مصرف اهمیت زیادی دارد.",
    "بهتر است محصولات فعال را یک‌باره و هم‌زمان وارد روتین نکنید و در صورت بروز تحریک، مصرف را متوقف و راهنمایی تخصصی دریافت کنید.",
  ],
  4: [
    "یک روتین ساده و منظم معمولاً از تعداد زیادی محصول نامرتبط مؤثرتر است. صبح‌ها پاک‌سازی ملایم، مرطوب‌کننده سبک و ضدآفتاب را در نظر بگیرید.",
    "شب‌ها پوست را به‌آرامی پاک کنید و از مرطوب‌کننده متناسب با نیاز پوست استفاده کنید. در صورت استفاده از ترکیبات فعال، دستور مصرف محصول را رعایت کنید.",
    "برای ارزیابی نتیجه، به پوست زمان بدهید و از تغییر مداوم محصولات خودداری کنید.",
  ],
  5: [
    "نوع پوست معمولاً در یکی از گروه‌های خشک، چرب، مختلط یا نرمال قرار می‌گیرد؛ با این حال وضعیت پوست می‌تواند تحت تأثیر آب‌وهوا، محصولات و شرایط محیطی تغییر کند.",
    "پس از شست‌وشوی ملایم، مدتی به پوست فرصت دهید و احساس کشیدگی، برق افتادن یا چربی در نواحی مختلف صورت را بررسی کنید.",
    "این بررسی خانگی فقط یک راهنمای اولیه است و جای ارزیابی تخصصی را نمی‌گیرد.",
  ],
  6: [
    "پوست خشک معمولاً چربی کمتری تولید می‌کند؛ اما کم‌آبی به کاهش آب موجود در لایه‌های سطحی پوست اشاره دارد و ممکن است در انواع پوست دیده شود.",
    "احساس کشیدگی، زبری و پوسته‌پوسته شدن می‌تواند در خشکی دیده شود. در کم‌آبی ممکن است پوست کدر یا کم‌طراوت به نظر برسد.",
    "انتخاب مرطوب‌کننده مناسب و مراقبت ملایم می‌تواند به بهبود احساس راحتی پوست کمک کند.",
  ],
};

export default function Blog() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const visibleArticles = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("fa");
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "all" || article.category === activeCategory;
      const matchesSearch =
        !term ||
        article.title.toLocaleLowerCase("fa").includes(term) ||
        article.excerpt.toLocaleLowerCase("fa").includes(term) ||
        article.categoryLabel.toLocaleLowerCase("fa").includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selected = articles.find((article) => article.id === selectedArticle);

  return (
    <div className="app blog-page" dir="rtl">
<header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-symbol">S</span>
          <span>
            SKIN<span className="brand-light">AI</span>
          </span>
        </a>

        <button
          type="button"
          className={`mobile-menu-toggle ${mobileMenuOpen ? "is-open" : ""}`}
          aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span /> <span /> <span />
        </button>

<nav id="main-navigation" className={mobileMenuOpen ? "is-open" : ""}>
  <a href="/#home" onClick={() => setMobileMenuOpen(false)}>خانه</a>
  <a href="/#features" onClick={() => setMobileMenuOpen(false)}>قابلیت‌ها</a>
  <a href="/#journey" onClick={() => setMobileMenuOpen(false)}>مراحل کار</a>
  <a href="/#guide" onClick={() => setMobileMenuOpen(false)}>راهنمای عکس</a>
  <a href="/blog" onClick={() => setMobileMenuOpen(false)}>بلاگ</a>
  <a href="/#faq" onClick={() => setMobileMenuOpen(false)}>سؤالات</a>
</nav>

          <a
            href="/#analysis"
            className="nav-button"
            onClick={() => setMobileMenuOpen(false)}
          >
            شروع تحلیل <span>←</span>
          </a>
      </header>

      <main className="blog-main">
        <section className="blog-hero">
          <div className="blog-hero-copy">
            <span className="blog-eyebrow"><i /> SKIN AI JOURNAL</span>
            <h1>دانش مراقبت از پوست،<br /><span>ساده و آگاهانه</span></h1>
            <p>
              در مجله Skin AI درباره شناخت پوست، روتین‌های مراقبتی و ترکیبات
              پوستی بخوانید و آگاهانه‌تر از پوستتان مراقبت کنید.
            </p>
            <a className="btn-primary blog-hero-button" href="#blog-articles">
              مطالعه مطالب <span>←</span>
            </a>
          </div>
          <div className="blog-hero-art" aria-hidden="true">
            <div className="blog-art-orbit orbit-one" />
            <div className="blog-art-orbit orbit-two" />
            <div className="blog-art-center">
              <span className="blog-art-spark">✧</span>
              <span className="blog-art-face">S</span>
              <small>SKIN CARE NOTES</small>
            </div>
            <span className="blog-art-bubble bubble-one">♡</span>
            <span className="blog-art-bubble bubble-two">✦</span>
          </div>
        </section>

        {!selected ? (
          <>
            <section className="blog-intro-row">
              <div>
                <span className="section-eyebrow">EXPLORE & LEARN</span>
                <h2>از کجا شروع کنیم؟</h2>
                <p>موضوع مورد علاقه‌ات را انتخاب کن یا عنوان مطلب را جست‌وجو کن.</p>
              </div>
              <div className="blog-search">
                <span aria-hidden="true">⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="جست‌وجو در مطالب..."
                  aria-label="جست‌وجو در مطالب بلاگ"
                />
              </div>
            </section>

            <section className="blog-content-section" id="blog-articles">
              <div className="blog-category-list" aria-label="دسته‌بندی مطالب">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={activeCategory === category.id ? "active" : ""}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <div className="blog-section-heading">
                <div>
                  <span className="section-eyebrow">LATEST ARTICLES</span>
                  <h2>تازه‌ترین مطالب مجله</h2>
                </div>
                <span className="blog-result-count">{visibleArticles.length} مطلب</span>
              </div>

              {visibleArticles.length ? (
                <div className="blog-card-grid">
                  {visibleArticles.map((article, index) => (
                    <article className="blog-card" key={article.id}>

                                  <button
                                    type="button"
                                    className="blog-card-visual"
                                    onClick={() => setSelectedArticle(article.id)}
                                    aria-label={`مطالعه ${article.title}`}
                                  >
                                    <img
                                      src={article.image}
                                      alt={article.title}
                                      loading="lazy"
                                    />

                                    <span className="blog-card-number">
                                      {String(index + 1).padStart(2, "0")}
                                    </span>
                                  </button>

                      <div className="blog-card-body">
                        <span className="blog-card-category">{article.categoryLabel}</span>
                        <h3>{article.title}</h3>
                        <p>{article.excerpt}</p>
                        <div className="blog-card-bottom">
                          <span>{article.readTime}</span>
                          <button type="button" onClick={() => setSelectedArticle(article.id)}>
                            ادامه مطلب <b>←</b>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="blog-empty">
                  مطلبی با این عنوان پیدا نشد. عبارت دیگری را جست‌وجو کن.
                </div>
              )}
            </section>
          </>
        ) : (
          <section className="blog-article-view">
            <button className="blog-back-button" onClick={() => setSelectedArticle(null)}>
              <span>→</span> بازگشت به همه مطالب
            </button>
            <div className="blog-article-cover">
                  <img src={selected.image} alt={selected.title} />
                </div>
            <div className="blog-article-content">
              <span className="blog-card-category">{selected.categoryLabel}</span>
              <h2>{selected.title}</h2>
              <div className="blog-article-meta">{selected.readTime} · مجله آموزشی Skin AI</div>
              <p className="blog-article-lead">{selected.excerpt}</p>
              {articleBody[selected.id].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <div className="blog-article-note">
                مطالب این مجله جنبه آموزشی دارند و جایگزین تشخیص یا توصیه پزشکی
                متخصص پوست نیستند.
              </div>
              <button className="btn-secondary" onClick={() => setSelectedArticle(null)}>
                بازگشت به مجله
              </button>
            </div>
          </section>
        )}
      </main>

<footer className="site-footer">
  <div className="footer-main">

    {/* معرفی برند */}
    <div className="footer-about">
      <div className="footer-logo">
        <span className="footer-logo-icon">✦</span>
        <span>NELY</span>
      </div>

      <p>
        زیبایی پوستت از شناخت درست اون شروع می‌شه.
        با کمک هوش مصنوعی، نیازهای پوستت رو بهتر بشناس
        و قدم‌های آگاهانه‌تری برای مراقبت ازش بردار.
      </p>

      <span className="footer-tagline">
        SMART SKIN ANALYSIS
      </span>
    </div>

    {/* دسترسی سریع */}
    <div className="footer-links">
      <h4>دسترسی سریع</h4>
      <a href="#home">صفحه اصلی</a>
      <a href="#guide">راهنمای عکاسی</a>
      <a href="#analysis">تحلیل پوست</a>
    </div>

    {/* درباره تحلیل */}
    <div className="footer-links">
      <h4>درباره NELY</h4>
      <p>شناخت بهتر پوست، انتخاب آگاهانه‌تر.</p>
      <div className="footer-feature">
        <span>✧</span>
        تحلیل هوشمند پوست
      </div>
      <div className="footer-feature">
        <span>✧</span>
        پیشنهادهای شخصی‌سازی‌شده
      </div>
    </div>

  </div>

  {/* نوار پایانی */}
  <div className="footer-bottom">
    <span>ساخته‌شده با عشق برای مراقبت بهتر از پوست تو ♡</span>
    <span className="footer-copy">© 2026 NELY SKINCARE</span>
  </div>
</footer>
    </div>
  );
}
