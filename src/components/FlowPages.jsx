import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, ScanFace, Smartphone, X, Sun, Glasses, Sparkles, Camera as CameraIcon, LockKeyhole, CircleCheck, RotateCcw } from 'lucide-react';
import './FlowPages.css';

export function PhoneLogin({ onSuccess, onBack }) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [stage, setStage] = useState('phone');
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(117);
  useEffect(() => {
    if (stage !== 'otp' || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [stage, seconds]);
  const normalized = phone.replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '').replace(/^98/, '0');
  const sendCode = () => {
    if (!/^09\d{9}$/.test(normalized)) { setError('شماره موبایل معتبر وارد کن.'); return; }
    setError(''); setPhone(normalized); setStage('otp'); setSeconds(117);
  };
  const verify = () => {
    if (!/^\d{4}$/.test(otp)) { setError('کد چهاررقمی را کامل وارد کن.'); return; }
    setError(''); onSuccess?.(normalized);
  };
  return <main className="flow-shell" dir="rtl">
    <div className="flow-bubbles" aria-hidden="true"><i/><i/><i/><i/><i/></div>
    <header className="flow-top"><button className="flow-back" onClick={onBack}><ArrowRight size={20}/> بازگشت</button><div className="infinity-logo">∞</div></header>
    <section className="login-panel">
      {stage === 'phone' ? <>
        <h1>خوش<span> آمدید</span></h1><h2>خوشحالیم که دوباره می‌بینیمتون</h2>
        <p>شماره موبایلت رو برای ادامه وارد کن</p>
        <label className="flow-input"><Smartphone/><input inputMode="numeric" autoComplete="tel" maxLength={11} value={phone} onChange={e=>{setPhone(e.target.value.replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g,'').slice(0,11));setError('')}} placeholder="شماره موبایل" /></label>
        {error && <div className="flow-error">{error}</div>}
        <button className="flow-primary" onClick={sendCode}>تایید <ArrowLeft/></button>
      </> : <>
        <h1>تأیید <span>شماره</span></h1><h2>کد ارسال‌شده به {phone} را وارد کن</h2>
        <button className="flow-link" onClick={()=>{setStage('phone');setOtp('')}}>تغییر شماره موبایل</button>
        <div className="otp-inputs" dir="ltr">{[0,1,2,3].map(i=><input key={i} inputMode="numeric" maxLength={1} value={otp[i]||''} onChange={e=>{const v=e.target.value.replace(/\D/g,'');setOtp(old=>{const a=old.split('');a[i]=v;return a.join('').slice(0,4)});if(v && i<3) document.getElementById(`otp-${i+1}`)?.focus()}} id={`otp-${i}`} />)}</div>
        <div className="otp-time">{seconds ? `ارسال مجدد تا ${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}` : <button className="flow-link" onClick={()=>setSeconds(117)}>ارسال مجدد کد</button>}</div>
        <p className="demo-note">حالت نمایشی: برای ادامه هر کد چهاررقمی قابل قبول است.</p>
        {error && <div className="flow-error">{error}</div>}
        <button className="flow-primary" onClick={verify}>تایید کد <ArrowLeft/></button>
      </>}
    </section>
    <footer className="flow-footer"><span>حریم خصوصی</span><b>·</b><span>شرایط استفاده</span><b>·</b><span>درباره ما</span></footer>
  </main>;
}


export function SkinConsent({ onContinue, onBack, answers }) {
  const [accepted, setAccepted] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <main className="consent-shell" dir="rtl">
      <div className="consent-inner">

        {/* تصویر اصلی آنالیز پوست */}
        <div className="face-map-art">
          <img
            src="/nely-skin-consent.png"
            alt="نمایش نواحی مختلف صورت برای بررسی ظاهری"
          />
          <span className="zone-label zone-forehead">چین‌وچروک</span>
          <span className="zone-label zone-nose">منافذ</span>
          <span className="zone-label zone-cheek">لک</span>
          <span className="zone-label zone-jaw">رنگ پوست</span>
        </div>

        <h1>پوستت رو تحلیل کنیم!</h1>

        <p className="consent-subtitle">
          صورتت رو اسکن کن تا ببینیم پوستت واقعاً به چه چیزی نیاز داره.
        </p>

        {answers && (
          <p className="consent-saved-note">
            اطلاعات اولیه پرسشنامه ثبت شد
            {answers.skinType
              ? ` · نوع پوست انتخابی: ${answers.skinType}`
              : ""}
          </p>
        )}

        {/* تأیید شرایط استفاده */}
        <div
          className="consent-check"
          onClick={() => setAccepted(v => !v)}
          role="checkbox"
          aria-checked={accepted}
          tabIndex={0}
          onKeyDown={e =>
            e.key === "Enter" && setAccepted(v => !v)
          }
        >
          <span className={`check-square ${accepted ? "checked" : ""}`}>
            {accepted && <Check size={18} />}
          </span>

          <span>
            با <a href="#terms" onClick={e => e.stopPropagation()}>
              شرایط استفاده
            </a>{" "}
            و{" "}
            <a href="#privacy" onClick={e => e.stopPropagation()}>
              حریم خصوصی
            </a>{" "}
            موافقم.
          </span>

          <span className="lock-bubble">
            <LockKeyhole />
          </span>
        </div>

        <button
          className="flow-primary"
          disabled={!accepted}
          onClick={() => setGuideOpen(true)}
        >
          شروع کنیم <ArrowLeft />
        </button>

        <button className="consent-secondary" onClick={onBack}>
          <span>بازگشت به مرحله قبل</span>
          <span className="chat-dot">▰</span>
        </button>
      </div>

      {/* پنجره راهنمای عکاسی */}
      {guideOpen && (
        <div
          className="guide-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-title"
        >
          <button
            className="guide-scrim"
            onClick={() => setGuideOpen(false)}
            aria-label="بستن"
          />

          <section className="guide-sheet">

            <button
              className="guide-close"
              onClick={() => setGuideOpen(false)}
            >
              <X />
            </button>

            <div className="sheet-handle" />

            <h2 id="guide-title">نور مناسب</h2>

            <strong className="guide-important">مهم</strong>

            <p>
              عکس باید با نور یکنواخت و روبه‌رو گرفته شود.
              سایه شدید نتیجه را خراب می‌کند.
            </p>

              {/* نکات مهم عکاسی */}
              <div className="light-tips">
                <div>
                  <img src="/remove-glasses.png" alt="برداشتن عینک" />
                  <b>عینک رو بردار</b>
                </div>

                <div>
                  <img src="face-natural-light.png" alt="نور طبیعی" />
                  <b>رو به نور بایست</b>
                </div>

                <div>
                  <img src="/no-makeup.png" alt="بدون آرایش" />
                  <b>آرایش نداشته باش</b>
                </div>

                <div>
                  <img src="/center-face.png" alt="قرارگیری در مرکز کادر" />
                  <b>خودت رو وسط کادر قرار بده</b>
                </div>
              </div>


            {/* تصاویر نمونه عکس درست و نادرست */}
            <div className="photo-examples">

              <div className="bad-photo">
                <img
                  src="/nely-bad-photo.png"
                  alt="نمونه عکس با نور کم و سایه‌دار"
                />

                <b>عکس نادرست</b>
                <small>نور کم و سایه‌دار</small>
              </div>

              <div className="good-photo">
                <img
                  src="/nely-good-photo.png"
                  alt="نمونه عکس با نور یکنواخت و روبه‌رو"
                />

                <b>عکس درست</b>
                <small>نور یکنواخت و روبه‌رو</small>
              </div>

            </div>

            <button className="flow-primary" onClick={onContinue}>
              متوجه شدم <ArrowLeft />
            </button>

          </section>
        </div>
      )}
    </main>
  );
}


export function AnalysisStatus({ photo, onDone, onRetake }) {
  const [progress, setProgress] = useState(8);
  const [finished, setFinished] = useState(false);
  useEffect(()=>{
    if(finished) return;
    const id=window.setInterval(()=>setProgress(p=>{if(p>=100){window.clearInterval(id);setFinished(true);return 100;}return Math.min(100,p+Math.random()*5+1)}),420);
    return ()=>window.clearInterval(id);
  },[finished]);
  const status = progress < 28 ? 'در حال ارسال تصویر' : progress < 78 ? 'در حال آنالیز پوست' : progress < 100 ? 'در حال آماده‌سازی گزارش' : 'آنالیز انجام شد';
  return <main className="analysis-shell" dir="rtl"><div className="analysis-glow"/><header className="analysis-brand"><span className="infinity-logo">∞</span><span>تحلیل هوشمند پوست</span></header><section className="analysis-card"><div className="analysis-photo-frame">{photo && <img src={photo} alt="تصویر ثبت‌شده برای تحلیل"/>}<span className="corner c1"/><span className="corner c2"/><span className="corner c3"/><span className="corner c4"/><span className="scan-sweep"/></div><h1>{finished?'آنالیز انجام شد':'تحلیل پوست شروع شد'}</h1><p>{finished?'تصویر شما با موفقیت در مرحله نمایشی پردازش شد.':'عکس ثبت شد. تا پایان این مرحله صفحه را نبند.'}</p><div className="analysis-steps"><div className="analysis-step done"><span><Check/></span><b>ارسال تصویر</b></div><div className={`analysis-step ${progress>=28?'active':''} ${finished?'done':''}`}><span>{finished?<Check/>:<i/>}</span><b>آنالیز پوست</b></div><div className={`analysis-step ${finished?'done':''}`}><span>{finished?<Check/>:<i/>}</span><b>آماده‌سازی گزارش</b></div></div><div className="analysis-status-line"><b>{status}</b><strong>{Math.round(progress)}٪</strong></div><div className="analysis-progress"><span style={{width:`${progress}%`}}/></div>{finished?<div className="analysis-finished"><CircleCheck/><span>مرحله نمایشی آنالیز به پایان رسید.</span></div>:<p className="analysis-lock"><LockKeyhole size={17}/> لطفاً این صفحه را نبند</p>}<div className="analysis-actions">{finished&&<button className="flow-primary" onClick={onDone}>ادامه <ArrowLeft/></button>}<button className="analysis-retake" onClick={onRetake}><RotateCcw size={16}/> {finished?'تحلیل تصویر دیگری':'بازگشت و ثبت مجدد عکس'}</button></div><small className="analysis-disclaimer">این نسخه فعلاً وضعیت‌های فرآیند را شبیه‌سازی می‌کند؛ نتیجه تشخیصی یا تحلیل واقعی تولید نمی‌شود.</small></section></main>;
}

export function Onboarding({ onComplete }) {
  const [index, setIndex] = useState(0);
  const slides = [
    { title: <>با پوست خودت<br/><em>بیشتر آشنا شو</em></>, desc: 'در کمتر از چند دقیقه، مسیر شناخت و مراقبت از پوستت رو شروع کن.', image: '/a_clean_modern_pastel_toned_beauty_skin_care_con2.png', tag: 'شناخت بهتر پوست' },
    { title: <>تحلیل هوشمند مصنوعی<br/><em>مستقیم روی چهره شما</em></>, desc: 'با کمک پردازش تصویر، ویژگی‌های ظاهری پوستت رو بررسی می‌کنیم.', image: '/a_clean_modern_pastel_toned_beauty_skin_care_con3.png', tag: 'تحلیل تصویری' },
    { title: <>روتین مراقبتی<br/><em>متناسب با نیاز تو</em></>, desc: 'با پاسخ به چند سؤال و ثبت تصویر مناسب، برای مراقبت آگاهانه‌تر آماده شو.', image: '/a_clean_modern_pastel_toned_beauty_skin_care_con4.png', tag: 'مراقبت شخصی‌سازی‌شده' },
  ];
  const slide = slides[index];
  return <main className="onboarding-shell" dir="rtl"><button className="onboarding-skip" onClick={onComplete}>رد کردن</button><div className="onboarding-orb orb-a"/><div className="onboarding-orb orb-b"/><section className="onboarding-content"><div className="onboarding-visual"><img src={slide.image} alt="تحلیل هوشمند پوست"/><div className="onboarding-scan-frame"><i/><i/><i/><i/></div><span className="onboarding-chip"><Sparkles size={15}/>{slide.tag}</span></div><div className="onboarding-copy"><span className="onboarding-kicker">NELY · SMART SKIN</span><h1>{slide.title}</h1><p>{slide.desc}</p><div className="onboarding-points"><span><ScanFace/> تحلیل هوشمند پوست</span><span><ShieldCheck/> حفظ حریم خصوصی</span><span><Sparkles/> پیشنهاد شخصی‌سازی‌شده</span></div></div></section><footer className="onboarding-footer"><div className="onboarding-dots">{slides.map((_,i)=><button key={i} aria-label={`صفحه ${i+1}`} className={index===i?'active':''} onClick={()=>setIndex(i)}/>)}</div><button className="flow-primary" onClick={()=>index===slides.length-1?onComplete():setIndex(i=>i+1)}>{index===slides.length-1?'شروع کنیم':'بعدی'} <ArrowLeft/></button></footer></main>;
}
