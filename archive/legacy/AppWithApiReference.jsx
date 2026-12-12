
import { useEffect, useState } from "react";
import Camera from "../../src/components/Camera";

const API_URL = import.meta.env.VITE_API_URL || "";

const severityLabels = {
  low: "خفیف",
  moderate: "متوسط",
  high: "زیاد",
};

const features = [
  { icon: "✧", number: "01", title: "بررسی جوش", description: "بررسی نواحی دارای جوش و آکنه" },
  { icon: "◉", number: "02", title: "تحلیل منافذ", description: "بررسی ظاهری بافت و منافذ پوست" },
  { icon: "♡", number: "03", title: "بررسی قرمزی", description: "شناسایی نواحی دارای قرمزی" },
  { icon: "✦", number: "04", title: "تحلیل چروک", description: "بررسی خطوط قابل مشاهده پوست" },
];

export default function App() {
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photo) {
      setPhotoUrl("");
      return;
    }

    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [photo]);

  async function startAnalysis() {
    if (!photo) {
      setError("ابتدا از صورت خود عکس بگیرید.");
      return;
    }

    setAnalyzing(true);
    setError("");
    setResults(null);

    try {
      const formData = new FormData();
      formData.append("file", photo);

      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "سرویس تحلیل هنوز راه‌اندازی نشده است."
            : "در پردازش تصویر مشکلی پیش آمد."
        );
      }

      const data = await response.json();

      if (!Array.isArray(data.results)) {
        throw new Error("ساختار پاسخ موتور تحلیل معتبر نیست.");
      }

      setResults(data);
    } catch (err) {
      setError(err.message || "ارتباط با موتور هوش مصنوعی برقرار نشد.");
    } finally {
      setAnalyzing(false);
    }
  }

  function resetAnalysis() {
    setPhoto(null);
    setResults(null);
    setError("");
  }

  function handleCapture(file) {
    setPhoto(file);
    setResults(null);
    setError("");
  }

  return (
    <div className="app" id="home">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-symbol">S</span>
          <span>SKIN<span className="brand-light">AI</span></span>
        </a>

        <nav>
          <a href="#home">خانه</a>
          <a href="#features">قابلیت‌ها</a>
          <a href="#camera">تحلیل پوست</a>
          <a href="#about">درباره ما</a>
        </nav>

        <a className="nav-button" href="#camera">
          شروع تحلیل <span>←</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-label">
              <span className="label-dot" />
              SMART SKIN ANALYSIS
            </div>

            <h1>
              زیبایی پوستت،
              <br />
              <span>از شناختش</span> شروع می‌شه.
            </h1>

            <p>
              با کمک فناوری هوش مصنوعی، پوستت رو بهتر بشناس.
              وضعیت ظاهری پوستت رو بررسی کن و برای مراقبت
              هوشمندانه‌تر قدم بردار.
            </p>

            <div className="hero-actions">
              <a href="#camera" className="btn-primary hero-button">
                شروع آنالیز پوست
                <span>←</span>
              </a>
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
          </div>
        </section>

        <section className="intro-strip">
          <div>
            <span>01</span>
            <strong>هوشمندانه بشناس</strong>
          </div>
          <i />
          <div>
            <span>02</span>
            <strong>نیاز پوستت رو پیدا کن</strong>
          </div>
          <i />
          <div>
            <span>03</span>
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
            <a href="#camera" className="text-link">
              شروع تجربه من <span>←</span>
            </a>
          </div>
        </section>

        <section className="camera-area" id="camera">
          <div className="section-heading">
            <span className="section-eyebrow">YOUR SKIN JOURNEY</span>
            <h2>وقتشه پوستت رو بهتر بشناسی!</h2>
            <p>
              دوربین رو فعال کن، صورتت رو در کادر قرار بده و عکس بگیر.
            </p>
          </div>

          <Camera onCapture={handleCapture} />
        </section>

        {photo && (
          <section className="analysis-section" id="analysis">
            <div className="section-heading">
              <span className="section-eyebrow">AI SKIN ANALYSIS</span>
              <h2>{results ? "گزارش تحلیل پوست" : "عکس شما آماده است!"}</h2>
              <p>
                {results
                  ? "گزارش بررسی تصویری پوست شما"
                  : "در صورت مناسب بودن تصویر، تحلیل را شروع کنید."}
              </p>
            </div>

            {!results && (
              <div className="analysis-start">
                <div className="analysis-photo">
                  <img src={photoUrl} alt="تصویر ثبت شده برای تحلیل پوست" />
                </div>

                <button
                  className="btn-primary analysis-button"
                  onClick={startAnalysis}
                  disabled={analyzing}
                >
                  {analyzing ? "در حال تحلیل تصویر..." : "شروع آنالیز پوست"}
                  {!analyzing && <span>←</span>}
                </button>

                {analyzing && (
                  <p className="analysis-loading">
                    موتور تحلیل در حال بررسی تصویر است...
                  </p>
                )}
              </div>
            )}

            {error && (
              <div className="camera-error" role="alert">
                {error}
              </div>
            )}

            {results && (
              <div className="analysis-results">
                <div className="result-summary">
                  <h3>گزارش شناسایی ویژگی‌های پوست</h3>
                  <p>
                    نتایج بر اساس خروجی واقعی مدل‌های پردازش تصویر نمایش داده شده‌اند.
                  </p>
                </div>

                {results.results.length === 0 ? (
                  <p className="empty-results">
                    مورد قابل گزارشی در این تصویر ثبت نشده است.
                  </p>
                ) : (
                  <div className="result-grid">
                    {results.results.map((item, index) => {
                      const confidence = Math.round(
                        Math.max(0, Math.min(1, Number(item.confidence) || 0)) * 100
                      );

                      return (
                        <article className="result-card" key={item.key || index}>
                          <h3>{item.label}</h3>
                          <div className="result-percentage">{confidence}%</div>
                          <p>اطمینان مدل از شناسایی</p>
                          <div className="result-progress">
                            <span style={{ width: `${confidence}%` }} />
                          </div>

                          {item.severity && (
                            <div className="result-severity">
                              شدت مشاهده‌شده:
                              <strong>
                                {severityLabels[item.severity] || item.severity}
                              </strong>
                            </div>
                          )}

                          {item.affected_area != null && (
                            <div className="result-area">
                              میزان ناحیه درگیر: {item.affected_area}%
                            </div>
                          )}

                          {item.description && <p>{item.description}</p>}
                        </article>
                      );
                    })}
                  </div>
                )}

                <p className="analysis-disclaimer">
                  این گزارش صرفاً تحلیل تصویری و غیرتشخیصی است و جایگزین
                  معاینه متخصص پوست نیست.
                </p>

                <button className="btn-secondary" onClick={resetAnalysis}>
                  ثبت عکس جدید
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      <footer id="about">
        <a className="brand footer-brand" href="#home">
          <span className="brand-symbol">S</span>
          <span>SKIN<span className="brand-light">AI</span></span>
        </a>
        <p>زیبایی از شناخت و مراقبت شروع می‌شود.</p>
        <small>© Skin AI — Smart Skin Analysis</small>
      </footer>
    </div>
  );
}
