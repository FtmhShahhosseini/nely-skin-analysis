import SkinQuestionnaire from "./SkinQuestionnaire";
import Camera from "./components/Camera";
import { useEffect, useState } from "react";
import Blog from "./Blog";
import { Onboarding, PhoneLogin, SkinConsent, AnalysisStatus } from "./components/FlowPages";
import {
  ScanFace,
  Microscope,
  WandSparkles,
  Sun,
  FilterX,
  Camera as CameraIcon
} from "lucide-react";

const features = [
  {
    icon: "✧",
    number: "01",
    title: "بررسی جوش",
    description: "بررسی نواحی دارای جوش و آکنه",
  },
  {
    icon: "◉",
    number: "02",
    title: "تحلیل منافذ",
    description: "بررسی ظاهری بافت و منافذ پوست",
  },
  {
    icon: "♡",
    number: "03",
    title: "بررسی قرمزی",
    description: "شناسایی نواحی دارای قرمزی",
  },
  {
    icon: "✦",
    number: "04",
    title: "تحلیل چروک",
    description: "بررسی خطوط قابل مشاهده پوست",
  },
];

export default function App() {
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  // وضعیت پرسشنامه و دوربین
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [flow, setFlow] = useState("home");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Subtle entrance animations and reading progress indicator
  useEffect(() => {
    const revealItems = document.querySelectorAll(
      ".hero-content, .hero-visual, .intro-strip, .section-heading, .feature-card, .how-section, .journey-card, .photo-guide-section, .care-basic-card, .faq-item, .final-cta-section"
    );
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    }
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }, []);

  // Live pointer lighting + subtle 3D tilt for desktop interactions
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const root = document.querySelector(".app");
    const onPointerMove = (event) => {
      root?.style.setProperty("--pointer-x", `${event.clientX}px`);
      root?.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const cards = document.querySelectorAll(".feature-card, .journey-card, .care-basic-card");
    const cleanups = [];
    cards.forEach((card) => {
      const move = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 8}deg`);
        card.style.setProperty("--spot-x", `${x * 100}%`);
        card.style.setProperty("--spot-y", `${y * 100}%`);
      };
      const leave = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      document.documentElement.style.setProperty("--page-progress", `${progress}%`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // مدیریت تصویر انتخاب‌شده
  useEffect(() => {
    if (!photo) {
      setPhotoUrl("");
      return;
    }

    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [photo]);

  // تکمیل پرسشنامه و رفتن به مرحله تصویربرداری
  function handleQuestionnaireComplete(answers) {
    setQuestionnaireAnswers(answers);
    setFlow("consent");
  }

  // شروع پرسشنامه مستقل
  function startQuestionnaire() {
    setFlow("onboarding");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // بازگشت از پرسشنامه به صفحه اصلی
  function backToHome() {
    setFlow("home");
  }

  // هر مرحله از ابتدای صفحه نمایش داده شود؛ در غیر این صورت ممکن است
  // پس از تعویض کامپوننت، اسکرول قبلی کاربر باقی بماند و صفحه خالی به نظر برسد.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [flow]);

  // نمایش صفحه بلاگ
  if (window.location.pathname.replace(/\/+$/, "") === "/blog") {
    return <Blog />;
  }

  if (flow === "onboarding") {
    return <Onboarding onComplete={() => setFlow("login")} />;
  }

  if (flow === "login") {
    return <PhoneLogin onBack={backToHome} onSuccess={(phone) => { setPhoneNumber(phone); setFlow("questionnaire"); }} />;
  }

  if (flow === "consent") {
    return <SkinConsent answers={questionnaireAnswers} onBack={() => setFlow("questionnaire")} onContinue={() => setFlow("camera")} />;
  }

  if (flow === "camera") {
    return <Camera onBack={() => setFlow("consent")} onCapture={(file) => { setPhoto(file); setFlow("analysis"); }} />;
  }

  if (flow === "analysis") {
    return <AnalysisStatus photo={photoUrl} onDone={() => { setPhoto(null); setFlow("home"); }} onRetake={() => { setPhoto(null); setFlow("camera"); }} />;
  }

  // پرسشنامه بخشی از جریان اصلی مراحل است، نه یک نمایش شرطی جداگانه.
      if (flow === "questionnaire") {
  return (
    <SkinQuestionnaire
      phoneNumber={phoneNumber}
      onComplete={handleQuestionnaireComplete}
      onStartScan={handleQuestionnaireComplete}
    />
  );
}
  return (
    <div className="app" id="home">
      <div className="reading-progress" aria-hidden="true" />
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
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>خانه</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>قابلیت‌ها</a>

          <a href="#journey" onClick={() => setMobileMenuOpen(false)}>مراحل کار</a>
          <a href="#guide" onClick={() => setMobileMenuOpen(false)}>راهنمای عکس</a>
          <a href="/blog" onClick={() => setMobileMenuOpen(false)}>بلاگ</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>سؤالات</a>
        </nav>

        <button
          type="button"
          className="nav-button"
          onClick={() => { setMobileMenuOpen(false); startQuestionnaire(); }}
        >
          شروع تحلیل <span>←</span>
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-label">
              <span className="label-dot" />
              SMART SKIN ANALYSIS
            </div>

            <h1>
              زیبایـی پوستت،
              <br />
              <span>از شناختش</span> شروع می‌شه.
            </h1>

            <p>
              با کمک فناوری هوش مصنوعی، پوستت رو بهتر بشناس.
              وضعیت ظاهری پوستت رو بررسی کن و برای مراقبت
              هوشمندانه‌تر قدم بردار.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary hero-button"
                onClick={startQuestionnaire}
              >
                شروع آنالیز پوست
                <span>←</span>
              </button>

              <a href="#features" className="hero-secondary">
                آشنایی با قابلیت‌ها
              </a>
            </div>

            <div className="hero-trust">
              <span>✧</span>
              تحلیل تصویری هوشمند و غیرتشخیصی پوست
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/a_clean_modern_pastel_toned_beauty_skin_care_con.png"
                alt="زیبایی و مراقبت از پوست صورت"
              />

              <div className="image-overlay" />
              <div className="hero-scan-layer" aria-hidden="true">
                <span className="scan-line" />
                <span className="scan-cross scan-cross-one" />
                <span className="scan-cross scan-cross-two" />
                <span className="scan-cross scan-cross-three" />
                <span className="scan-ring" />
              </div>
             

              <div className="image-caption">
                <span className="caption-icon">✧</span>
                <div>
                  <strong>Discover your skin</strong>
                  <small>Beauty begins with care</small>
                </div>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span>✧</span>
              مراقبت هوشمند پوست
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-check">✓</span>
              <div>
                <strong>تحلیل اختصاصی</strong>
                <small>متناسب با تصویر شما</small>
              </div>
            </div>

            <div className="hero-decoration decoration-one" />
            <div className="hero-decoration decoration-two" />
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
            <div className="hero-data-chip data-chip-one"><span></span> آنالیز هوشمند بافت پوست</div>
            <div className="hero-data-chip data-chip-two"><span></span> بررسی مشکلات پوستی شما</div>
          </div>
        </section>
              <section className="intro-strip">
  <div>
    <ScanFace size={23} strokeWidth={1.6} />
    <strong>هوشمندانه بشناس</strong>
  </div>

  <i />

  <div>
    <Microscope size={23} strokeWidth={1.6} />
    <strong>نیاز پوستت رو پیدا کن</strong>
  </div>

  <i />

  <div>
    <WandSparkles size={23} strokeWidth={1.6} />
    <strong>مراقبت آگاهانه‌تر</strong>
  </div>
</section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-eyebrow">OUR FEATURES</span>
            <h2>پوستت رو از نزدیک‌تر بشناس</h2>
            <p>
              بررسی چند ویژگی ظاهری پوست با کمک فناوری پردازش تصویر
            </p>
          </div>

          <div className="features">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">{feature.number}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="feature-arrow">←</span>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section">
          <div className="how-image">
            <img
              src="/skincare_ai_analysis.png"
              alt="مراقبت و رسیدگی به پوست"
              loading="lazy"
            />
          </div>

          <div className="how-content">
            <span className="section-eyebrow">SIMPLE & SMART</span>

            <h2>فقط یک عکس تا شناخت بهتر پوستت فاصله داری.</h2>

            <p>
              در محیطی با نور مناسب از صورتت عکس بگیر.
              تصویر ثبت‌شده برای بررسی به موتور تحلیل ارسال می‌شود.
            </p>

            <button
              type="button"
              className="text-link"
              onClick={startQuestionnaire}
            >
              شروع تجربه من <span>←</span>
            </button>
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-heading">
            <span className="section-eyebrow">YOUR SKIN JOURNEY</span>
            <h2>از شناخت تا مراقبت، فقط سه قدم</h2>
            <p>فرآیند طراحی شده تا ساده، قابل فهم و بدون پیچیدگی باشد.</p>
          </div>
          <div className="journey-grid">
            <article className="journey-card">
              <span className="journey-number">01</span>
              <span className="journey-icon">◎</span>
              <h3>پرسشنامه کوتاه</h3>
              <p>به چند سؤال درباره تجربه و وضعیت پوستت پاسخ بده.</p>
            </article>
            <article className="journey-card journey-card-featured">
              <span className="journey-number">02</span>
              <span className="journey-icon">▧</span>
              <h3>ثبت تصویر</h3>
              <p>در نور مناسب یک تصویر واضح از صورتت ثبت کن.</p>
            </article>
            <article className="journey-card">
              <span className="journey-number">03</span>
              <span className="journey-icon">✧</span>
              <h3>مشاهده گزارش</h3>
              <p>خروجی تحلیل تصویری را به زبان ساده مشاهده کن.</p>
            </article>
          </div>
        </section>

        
<section className="photo-guide-section" id="guide">
  <div className="photo-guide-copy">
    <span className="section-eyebrow">BETTER PHOTO, BETTER INPUT</span>
    <h2>برای یک تصویر مناسب، این چند نکته رو رعایت کن.</h2>
    <p>
      کیفیت عکس روی ورودی مدل اثر می‌گذارد. قبل از شروع،
      این موارد را بررسی کن.
    </p>

    <button
      type="button"
      className="btn-primary"
      onClick={startQuestionnaire}
    >
      آماده‌ام، شروع کنیم <span>←</span>
    </button>
  </div>

  <div className="photo-checklist">

    <div className="photo-tip">
      <span className="photo-tip-icon">
        <Sun />
      </span>
      <div>
        <strong>نور طبیعی و یکنواخت</strong>
        <small>روبه‌روی پنجره بایست؛ نور مستقیم و سایه شدید نباشد.</small>
      </div>
    </div>

    <div className="photo-tip">
      <span className="photo-tip-icon">
        <ScanFace />
      </span>
      <div>
        <strong>صورت کاملاً داخل کادر</strong>
        <small>چهره روبه‌دوربین باشد و بخش‌های اصلی صورت دیده شوند.</small>
      </div>
    </div>

    <div className="photo-tip">
      <span className="photo-tip-icon">
        <FilterX />
      </span>
      <div>
        <strong>بدون فیلتر و افکت</strong>
        <small>از فیلتر زیبایی، آرایش سنگین و ویرایش تصویر پرهیز کن.</small>
      </div>
    </div>

    <div className="photo-tip">
      <span className="photo-tip-icon">
        <CameraIcon />
      </span>
      <div>
        <strong>تصویر واضح و بدون لرزش</strong>
        <small>لنز دوربین را تمیز کن و هنگام ثبت عکس ثابت بمان.</small>
      </div>
    </div>

  </div>
</section>

        <section className="care-basics-section">
          <div className="section-heading">
            <span className="section-eyebrow">SKINCARE NOTES</span>
            <h2>چند اصل ساده برای مراقبت روزانه</h2>
            <p>پایه‌های عمومی مراقبت از پوست؛ انتخاب محصولات باید با نیاز و حساسیت پوستت هماهنگ باشد.</p>
          </div>
          <div className="care-basics-grid">
            <article className="care-basic-card"><span className="care-basic-icon">☼</span><h3>صبح‌ها</h3><p>پاک‌سازی ملایم، مرطوب‌کننده و ضدآفتاب متناسب با پوستت را در برنامه روزانه قرار بده.</p><small>روتین صبح</small></article>
            <article className="care-basic-card"><span className="care-basic-icon">☾</span><h3>شب‌ها</h3><p>آلودگی و ضدآفتاب روز را به‌آرامی پاک کن و از مرطوب‌کننده مناسب استفاده کن.</p><small>روتین شب</small></article>
            <article className="care-basic-card"><span className="care-basic-icon">♡</span><h3>پیوستگی</h3><p>محصولات جدید را یکی‌یکی وارد روتین کن و واکنش پوستت را زیر نظر داشته باش.</p><small>عادت هوشمندانه</small></article>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-intro">
            <span className="section-eyebrow">GOOD TO KNOW</span>
            <h2>سؤالاتی که شاید برات پیش بیاد</h2>
            <p>قبل از شروع، جواب چند سؤال رایج رو اینجا پیدا کن.</p>
            <a href="/blog" className="faq-more-link">مطالب بیشتر در مجله <span>←</span></a>
          </div>
          <div className="faq-list">
            {[
              { q: "آیا نتیجه تحلیل، تشخیص پزشکی محسوب می‌شود؟", a: "خیر. خروجی این سامانه صرفاً بررسی تصویری و اطلاعاتی است و جایگزین معاینه، تشخیص یا توصیه پزشک متخصص پوست نیست." },
              { q: "برای ثبت عکس باید آرایش داشته باشم؟", a: "بهتر است پوست تمیز و بدون فیلتر یا آرایش سنگین باشد تا ویژگی‌های ظاهری تصویر کمتر پوشانده شوند." },
              { q: "اگر نور محیط مناسب نباشد چه می‌شود؟", a: "نور کم، سایه شدید یا تار بودن تصویر می‌تواند روی کیفیت ورودی اثر بگذارد. بهتر است عکس را در نور طبیعی و یکنواخت ثبت کنی." },
              { q: "آیا می‌توانم دوباره تحلیل انجام بدهم؟", a: "بله. پس از پایان یک نوبت، می‌توانی با ثبت تصویر جدید فرآیند را دوباره انجام بدهی." },
            ].map((item, index) => (
              <article className={`faq-item ${openFaq === index ? "is-open" : ""}`} key={item.q}>
                <button type="button" className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{item.q}</span><b>{openFaq === index ? "−" : "+"}</b>
                </button>
                {openFaq === index && <p className="faq-answer">{item.a}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta-section">
          <div className="final-cta-orb" />
          <span className="section-eyebrow">A LITTLE CLOSER TO YOUR SKIN</span>
          <h2>وقتشه پوستت رو بهتر بشناسی.</h2>
          <p>با چند قدم ساده، اولین گزارش تصویری پوستت رو دریافت کن.</p>
          <button type="button" className="btn-primary" onClick={startQuestionnaire}>شروع تجربه Skin AI <span>←</span></button>
        </section>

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
