
import { useEffect, useMemo, useRef, useState } from "react";
import nelyImage from "./assets/nely.png";
import femaleAvatar from "./assets/nely-gender-female.png";
import maleAvatar from "./assets/nely-gender-male.png";
import "./SkinQuestionnaire.css";
import { CalendarDays, Camera, ClipboardList, ShieldCheck, Sparkles } from "lucide-react";

// ==========================================
// تنظیمات تاریخ شمسی
// ==========================================

const MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function toPersianNumber(value) {
  return String(value).replace(/\d/g, (digit) =>
    PERSIAN_DIGITS[Number(digit)]
  );
}

function isJalaliLeapYear(year) {
  const remainder = Number(year) % 33;

  return [1, 5, 9, 13, 17, 22, 26, 30].includes(remainder);
}

function getJalaliMonthDays(month, year) {
  const m = Number(month);

  if (m >= 1 && m <= 6) return 31;
  if (m >= 7 && m <= 11) return 30;

  if (m === 12) {
    return isJalaliLeapYear(year) ? 30 : 29;
  }

  return 31;
}

// ==========================================
// سؤالات پرسش‌نامه
// ==========================================

const QUESTIONS = [
  {
    id: "skinType",
    title: "فکر می‌کنی پوستت از چه نوعیه؟",
    hint: "اگه مطمئن نیستی، نگران نباش؛ با هم پیداش می‌کنیم.",
    type: "single",
    options: ["خشک", "نرمال", "چرب", "مختلط", "مطمئن نیستم"],
  },
  {
    id: "morningFeel",
    title: "صبح‌ها قبل از شستن صورت، پوستت چه حالیه؟",
    hint: "اولین حسی که به ذهنت می‌رسه رو انتخاب کن.",
    type: "single",
    options: [
      "کاملاً مات و بدون چربی",
      "بعضی قسمت‌ها چربه",
      "تقریباً همه‌جاش چربه",
      "معمولی و متعادله",
      "بستگی به روزش داره",
    ],
  },
  {
    id: "afterWash",
    title: "بعد از شستن صورت، پوستت چه حسی داره؟",
    hint: "منظورم همون چند دقیقه‌ی اول بعد از شست‌وشوعه.",
    type: "single",
    options: [
      "کشیده و خشک می‌شه",
      "نرمه و احساس راحتی دارم",
      "زود برق می‌افته",
      "بعضی قسمت‌ها خشک و بعضی چربه",
    ],
  },
  {
    id: "middayFeel",
    title: "چند ساعت بعد، پوستت معمولاً چه شکلیه؟",
    hint: "مثلاً وسط روز یا عصرها.",
    type: "single",
    options: [
      "همچنان خشکه و کش میاد",
      "فقط پیشونی و بینی برق می‌افته",
      "تقریباً کل صورتم چرب می‌شه",
      "متعادل می‌مونه",
      "متغیره و قابل پیش‌بینی نیست",
    ],
  },
  {
    id: "pores",
    title: "منافذ پوستت رو چطور می‌بینی؟",
    hint: "لازم نیست خیلی دقیق باشه؛ چیزی که خودت می‌بینی کافیه.",
    type: "single",
    options: [
      "تقریباً دیده نمی‌شن",
      "بیشتر روی بینی مشخصن",
      "روی بینی و گونه‌ها مشخصن",
      "در بیشتر قسمت‌های صورتم دیده می‌شن",
      "مطمئن نیستم",
    ],
  },
  {
    id: "acneFrequency",
    title: "این روزها جوش‌هات چقدر مهمون صورتتن؟",
    hint: "صادقانه بگو؛ اینجا خبری از قضاوت نیست!",
    type: "single",
    options: [
      "تقریباً هیچ‌وقت",
      "گاهی یکی‌دو تا",
      "هر ماه چند بار",
      "بیشتر وقت‌ها جوش دارم",
      "جوش‌های مداوم و زیاد",
    ],
  },
  {
    id: "acneTypes",
    title: "اگه جوش می‌زنی، بیشتر چه مدل جوشیه؟",
    hint: "می‌تونی چند مورد رو انتخاب کنی.",
    type: "multi",
    options: [
      "جوش‌های سرسیاه",
      "جوش‌های سرسفید و زیرپوستی",
      "جوش‌های قرمز و ملتهب",
      "جوش‌های دردناک و عمقی",
      "جوش‌های ریز و یک‌شکل",
      "فعلاً جوش ندارم",
    ],
  },
  {
    id: "concerns",
    title: "بیشتر دوست داری روی کدوم دغدغه کار کنیم؟",
    hint: "تا ۴ موردی که برات مهم‌تره رو انتخاب کن.",
    type: "multi",
    max: 4,
    options: [
      "جوش و جای جوش",
      "لک و تیرگی",
      "قرمزی و حساسیت",
      "خشکی و کم‌آبی",
      "منافذ و بافت ناهموار",
      "چروک و خطوط ریز",
      "کدر بودن و نداشتن شفافیت",
      "فعلاً فقط حفظ سلامت پوستم",
    ],
  },
  {
    id: "sensitivity",
    title: "پوستت زود واکنش نشون می‌ده؟",
    hint: "مثلاً با محصول جدید، آب داغ یا تغییر هوا.",
    type: "single",
    options: [
      "بله، زود قرمز یا ملتهب می‌شه",
      "گاهی سوزش یا خارش دارم",
      "فقط بعضی محصولات اذیتم می‌کنن",
      "نه، معمولاً مقاومه",
      "مطمئن نیستم",
    ],
  },
  {
    id: "reactions",
    title: "تا حالا محصولی باعث حساسیت یا جوش بیشترت شده؟",
    hint: "اگه یادت هست اسم محصول یا ترکیبش رو هم بنویس.",
    type: "text",
    placeholder: "مثلاً یک کرم عطری یا محصول حاوی رتینول…",
  },
  {
    id: "sunExposure",
    title: "روزانه چقدر در معرض آفتاب هستی؟",
    hint: "رفت‌وآمد روزانه‌ات رو در نظر بگیر.",
    type: "single",
    options: [
      "بیشتر روز داخل خونه‌ام",
      "کمتر از یک ساعت",
      "حدود ۱ تا ۳ ساعت",
      "بیشتر از ۳ ساعت",
    ],
  },
  {
    id: "sunscreen",
    title: "ضدآفتابت رو چقدر منظم استفاده می‌کنی؟",
    hint: "قول می‌دم قرار نیست بابتش سرزنشت کنم :)",
    type: "single",
    options: [
      "هر روز و تمدید هم می‌کنم",
      "هر روز، ولی تمدید نه",
      "فقط وقتی بیرون می‌رم",
      "گاهی یادم می‌ره",
      "اصلاً استفاده نمی‌کنم",
    ],
  },
  {
    id: "routine",
    title: "الان توی روتینت از چه محصولاتی استفاده می‌کنی؟",
    hint: "هر چیزی که استفاده می‌کنی بنویس؛ حتی اگه روتینت خیلی ساده‌ست.",
    type: "multi",
    options: [
      "شوینده",
      "مرطوب‌کننده",
      "ضدآفتاب",
      "سرم یا تونر",
      "لایه‌بردار",
      "محصول ضدجوش یا ضدلک",
      "فعلاً روتین خاصی ندارم",
    ],
  },
  {
    id: "ingredients",
    title: "تا حالا از کدوم ترکیبات فعال استفاده کردی؟",
    hint: "چند گزینه رو می‌تونی انتخاب کنی؛ اگه هیچ‌کدوم رو نمی‌شناسی اشکالی نداره.",
    type: "multi",
    options: [
      "نیاسینامید",
      "ویتامین C",
      "رتینول یا رتینال",
      "آزلائیک اسید",
      "سالیسیلیک اسید (BHA)",
      "AHA مثل گلیکولیک اسید",
      "هیالورونیک اسید",
      "هیچ‌کدوم / مطمئن نیستم",
    ],
  },
  {
    id: "routineDetails",
    title: "اسم محصولاتی که الان استفاده می‌کنی چیه؟",
    hint: "اگه اسم‌هاشون رو بنویسی، بهتر می‌تونم از تکرار ترکیبات نامناسب جلوگیری کنم.",
    type: "text",
    placeholder: "اسم برند و محصول‌ها رو اینجا بنویس…",
  },
  {
    id: "sleep",
    title: "خوابت این روزها چطوره؟",
    hint: "سبک زندگی هم می‌تونه روی حال پوست اثر بذاره.",
    type: "single",
    options: [
      "منظم و کافی",
      "معمولاً کمتر از ۶ ساعت",
      "۶ تا ۸ ساعت",
      "ساعت خوابم نامنظمه",
    ],
  },
  {
    id: "stress",
    title: "این روزها استرس و فشار ذهنی‌ات چقدره؟",
    hint: "فقط برای شناخت بهتر شرایطت می‌پرسم.",
    type: "single",
    options: [
      "کم",
      "متوسط",
      "زیاد",
      "خیلی زیاد و تقریباً همیشگی",
    ],
  },
];

// ==========================================
// شخصیت نلی
// ==========================================

function NellyMascot({ mood = "happy" }) {
  return (
    <div className={`nelly-mascot nelly-mascot--${mood}`}>
      <span className="mascot-glow" />

      <img
        src={nelyImage}
        alt="نلی، دستیار هوشمند پوست"
        className="nelly-mascot-image"
      />

      <span className="mascot-sparkle sparkle-one">✦</span>
      <span className="mascot-sparkle sparkle-two">✧</span>
    </div>
  );
}

function TypeMessage({ message }) {
  return <p className="nelly-message">{message}</p>;
}

// ==========================================
// ستون انتخاب تاریخ
// ==========================================

function WheelColumn({ items, value, onChange }) {
  const wheelRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  const itemHeight = 44;

  const selectedIndex = Math.max(
    0,
    items.findIndex(
      (item) => String(item.value) === String(value)
    )
  );

  useEffect(() => {
    const element = wheelRef.current;

    if (!element) return;

    element.scrollTop = selectedIndex * itemHeight;
  }, [items.length, selectedIndex]);

  const handleScroll = (event) => {
    const element = event.currentTarget;

    clearTimeout(scrollTimeoutRef.current);

    scrollTimeoutRef.current = setTimeout(() => {
      const index = Math.max(
        0,
        Math.min(
          Math.round(element.scrollTop / itemHeight),
          items.length - 1
        )
      );

      const selectedItem = items[index];

      if (selectedItem) {
        onChange(String(selectedItem.value));
      }
    }, 100);
  };

  useEffect(() => {
    return () => {
      clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <div className="wheel-column">
      <div
        className="wheel-list"
        ref={wheelRef}
        onScroll={handleScroll}
      >
        {items.map((item, index) => (
          <button
            type="button"
            key={item.value}
            className={`wheel-item ${
              String(item.value) === String(value)
                ? "active"
                : ""
            }`}
            onClick={() => {
              onChange(String(item.value));

              wheelRef.current?.scrollTo({
                top: index * itemHeight,
                behavior: "smooth",
              });
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// کامپوننت اصلی پرسش‌نامه
// ==========================================

export default function SkinQuestionnaire({
  onComplete,
  onStartScan,
  phoneNumber = "",
}) {
  // وضعیت انیمیشن خوشامدگویی

  const [showCompliment, setShowCompliment] = useState(false);
  const complimentTimerRef = useRef(null);

  // مرحله فعلی

  const [step, setStep] = useState(0);

  // اطلاعات کاربر

  const [formData, setFormData] = useState({
    name: "",
    phoneNumber,
    gender: "",
    birthDate: {
      year: "",
      month: "",
      day: "",
    },
    isPregnant: false,
    isBreastfeeding: false,
    skinType: "",
    morningFeel: "",
    afterWash: "",
    middayFeel: "",
    pores: "",
    acneFrequency: "",
    acneTypes: [],
    concerns: [],
    sensitivity: "",
    reactions: "",
    sunExposure: "",
    sunscreen: "",
    routine: [],
    ingredients: [],
    routineDetails: "",
    sleep: "",
    stress: "",
  });

  // وضعیت انتخاب تاریخ تولد

  const [calendarOpen, setCalendarOpen] = useState(false);

  const [draftBirthDate, setDraftBirthDate] = useState({
    year: "",
    month: "",
    day: "",
  });

  // سال‌های قابل انتخاب

  const years = useMemo(
    () => Array.from({ length: 90 }, (_, index) => 1405 - index),
    []
  );

  // روزهای ماه انتخاب‌شده

  const draftDays = useMemo(() => {
    const count = getJalaliMonthDays(
      draftBirthDate.month,
      draftBirthDate.year
    );

    return Array.from({ length: count }, (_, index) => ({
      value: String(index + 1),
      label: toPersianNumber(index + 1),
    }));
  }, [draftBirthDate.month, draftBirthDate.year]);

  // پاک‌سازی تایمر

  useEffect(() => {
    return () => {
      if (complimentTimerRef.current) {
        clearTimeout(complimentTimerRef.current);
      }
    };
  }, []);

  // مدیریت پیام خوشامدگویی

  useEffect(() => {
    if (step !== 0) {
      if (complimentTimerRef.current) {
        clearTimeout(complimentTimerRef.current);
        complimentTimerRef.current = null;
      }

      setShowCompliment(false);
    }
  }, [step]);

  // ==========================================
  // توابع تاریخ تولد
  // ==========================================

  const openBirthdayPicker = () => {
    setDraftBirthDate({
      year: formData.birthDate.year || "",
      month: formData.birthDate.month || "",
      day: formData.birthDate.day || "",
    });

    setCalendarOpen(true);
  };

  const closeBirthdayPicker = () => {
    setCalendarOpen(false);
  };

  const updateDraftDate = (key, value) => {
    setDraftBirthDate((old) => {
      const updated = {
        ...old,
        [key]: value,
      };

      if (key === "month" || key === "year") {
        const maxDays = getJalaliMonthDays(
          updated.month,
          updated.year
        );

        if (updated.day && Number(updated.day) > maxDays) {
          updated.day = String(maxDays);
        }
      }

      return updated;
    });
  };

  const confirmBirthday = () => {
    if (
      !draftBirthDate.year ||
      !draftBirthDate.month ||
      !draftBirthDate.day
    ) {
      return;
    }

    const maxDays = getJalaliMonthDays(
      draftBirthDate.month,
      draftBirthDate.year
    );

    if (Number(draftBirthDate.day) > maxDays) {
      return;
    }

    setFormData((old) => ({
      ...old,
      birthDate: { ...draftBirthDate },
    }));

    setCalendarOpen(false);
  };

  // ==========================================
  // اطلاعات و مراحل
  // ==========================================

  const isFemale = formData.gender === "female";

  const greetingName = formData.name.trim()
    ? `${formData.name.trim()} جان`
    : "دوست قشنگم";

  const steps = [
    { id: "name", kind: "name" },
    { id: "gender", kind: "gender" },
    { id: "birthDate", kind: "birthDate" },
    { id: "choice", kind: "choice" },

    ...(isFemale
      ? [{ id: "wellbeing", kind: "wellbeing" }]
      : []),

    ...QUESTIONS.map((question) => ({
      id: question.id,
      kind: "question",
      question,
    })),

    { id: "complete", kind: "complete" },
  ];

  const current = steps[step];

  const progress = Math.round(
    (step / (steps.length - 1)) * 100
  );

  // ==========================================
  // مدیریت اطلاعات فرم
  // ==========================================

  const updateField = (field, value) => {
    setFormData((old) => ({
      ...old,
      [field]: value,
    }));
  };

  const toggleMulti = (field, value, max) => {
    const currentValues = formData[field] || [];

    const exists = currentValues.includes(value);

    if (exists) {
      updateField(
        field,
        currentValues.filter((item) => item !== value)
      );
    } else if (!max || currentValues.length < max) {
      updateField(field, [...currentValues, value]);
    }
  };

  // ==========================================
  // اعتبارسنجی مراحل
  // ==========================================

  const canContinue = () => {
    if (current.kind === "name") {
      return formData.name.trim().length >= 2;
    }

    if (current.kind === "gender") {
      return Boolean(formData.gender);
    }

    if (current.kind === "birthDate") {
      return Boolean(
        formData.birthDate.year &&
        formData.birthDate.month &&
        formData.birthDate.day
      );
    }

    if (current.kind === "question") {
      const question = current.question;

      if (question.type === "single") {
        return Boolean(formData[question.id]);
      }

      if (question.type === "multi") {
        return (formData[question.id] || []).length > 0;
      }
    }

    return true;
  };

  // ==========================================
  // حرکت بین مراحل
  // ==========================================

  const goNext = () => {
    if (!canContinue()) return;

    if (current.kind === "complete") {
      onComplete?.({
        ...formData,
        analysisMode: "questionnaire",
      });

      return;
    }

    setCalendarOpen(false);

    setStep((value) =>
      Math.min(value + 1, steps.length - 1)
    );
  };

  const handleDirectScan = () => {
    onStartScan?.({
      ...formData,
      analysisMode: "scan",
    });
  };

  const goBack = () => {
    if (calendarOpen) {
      setCalendarOpen(false);
      return;
    }

    setStep((value) => Math.max(0, value - 1));
  };

  // ==========================================
  // نمایش تاریخ تولد
  // ==========================================

  const dateLabel =
    formData.birthDate.year &&
    formData.birthDate.month &&
    formData.birthDate.day
      ? `${toPersianNumber(formData.birthDate.day)} ${
          MONTHS[Number(formData.birthDate.month) - 1]
        } ${toPersianNumber(formData.birthDate.year)}`
      : "انتخاب تاریخ تولد";

  // ==========================================
  // پیام‌های نلی
  // ==========================================

  const messages = {
    name: "سلام! من نلی‌ام. قبل از شروع، دوست دارم با اسمت آشنا بشم.",

    gender: `${greetingName}، برای اینکه راهنمایی‌هام دقیق‌تر باشه، این گزینه رو انتخاب کن.`,

    birthDate: `${greetingName}، تاریخ تولدت رو بهم می‌گی؟`,

    choice: `خب ${greetingName}، اطلاعات اولیه‌ات رو داریم! حالا انتخاب با توئه؛ دوست داری چطور پوستت رو بررسی کنیم؟`,

    wellbeing: "یه سؤال کوچولو هم درباره شرایط این روزهات دارم؛ برای انتخاب ترکیبات مناسب‌تره.",

    complete: `مرسی که این‌قدر باحوصله جواب دادی ${greetingName}! حالا تصویر خیلی بهتری از پوستت دارم.`,
  };

  const titles = {
    name: "دوست داری چی صدات کنم؟",
    gender: "جنسیتت رو انتخاب کن",
    birthDate: "تاریخ تولدت چیه؟",
    choice: "مسیر شناخت پوستت رو انتخاب کن",
    wellbeing: "شرایط این روزهات رو بهم می‌گی؟",
    complete: "شناخت اولیه‌مون کامل شد!",
  };

  const title =
    current.kind === "question"
      ? current.question.title
      : titles[current.kind];

  // ==========================================
  // نمایش سؤال‌ها
  // ==========================================

  const renderQuestion = (question) => {
    if (question.type === "text") {
      return (
        <textarea
          className="nelly-textarea"
          rows="3"
          value={formData[question.id]}
          onChange={(event) =>
            updateField(question.id, event.target.value)
          }
          placeholder={question.placeholder}
        />
      );
    }

    return (
      <div
        className={`option-list ${
          question.type === "multi"
            ? "option-list--multi"
            : ""
        }`}
      >
        {question.options.map((option) => {
          const selected =
            question.type === "multi"
              ? (formData[question.id] || []).includes(option)
              : formData[question.id] === option;

          return (
            <button
              type="button"
              key={option}
              className={`answer-option ${
                selected ? "selected" : ""
              }`}
              onClick={() =>
                question.type === "multi"
                  ? toggleMulti(
                      question.id,
                      option,
                      question.max
                    )
                  : updateField(question.id, option)
              }
            >
              <span className="option-indicator">
                {selected ? "✓" : ""}
              </span>

              <span>{option}</span>
            </button>
          );
        })}
      </div>
    );
  };

  // ==========================================
  // رابط کاربری
  // ==========================================

  return (
    <main className="nelly-shell" dir="rtl">

      <div className="nelly-background-shape shape-one" />
      <div className="nelly-background-shape shape-two" />

      <header className="nelly-topbar">

        <div className="brand-mark">
          <span className="brand-symbol">✿</span>
          <span>NELY</span>
        </div>

        <div className="topbar-caption">
          <span className="online-dot" />
          همراه هوشمند مراقبت از پوست
        </div>

      </header>

      <section className="nelly-panel">

        <div className="panel-head">

          <div>
            <span className="eyebrow">
              YOUR SKIN JOURNEY
            </span>

            <h1>سفر شناخت پوست</h1>
          </div>

          <div className="progress-copy">
            <span>قدم‌به‌قدم داریم پیش می‌ریم</span>
            <strong>{progress}%</strong>
          </div>

        </div>

        <div className="journey-track">
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="step-view" key={current.id}>

          {/* شخصیت نلی */}

          <div className="step-mascot-wrap">
            <NellyMascot
              mood={
                current.kind === "complete"
                  ? "excited"
                  : "happy"
              }
            />
          </div>

          {/* پیام نلی */}

          <div className="conversation-bubble">

            <div className="bubble-title">
              نلی <span>✦</span>
            </div>

            <TypeMessage
              message={
                messages[current.kind] ||
                `${greetingName}، ${
                  current.question?.hint ||
                  "بیا این یکی رو هم با هم جواب بدیم."
                }`
              }
            />

          </div>

          <h2 className="question-title">
            {title}
          </h2>

          {/* ================================== */}
          {/* مرحله نام */}
          {/* ================================== */}

          {current.kind === "name" && (
            <div className="answer-area">

              <p className="field-hint">
                اسمی که دوست داری باهاش صدات کنم بنویس.
              </p>

              <input
                className="nelly-input"
                value={formData.name}
                onChange={(event) => {
                  const value = event.target.value;

                  if (/^[\u0600-\u06FFa-zA-Z\s‌]*$/.test(value)) {
                    updateField("name", value);

                    setShowCompliment(false);

                    if (complimentTimerRef.current) {
                      clearTimeout(complimentTimerRef.current);
                    }

                    if (value.trim().length >= 2) {
                      complimentTimerRef.current = setTimeout(() => {
                        setShowCompliment(true);
                      }, 1200);
                    }
                  }
                }}
                placeholder="مثلاً فاطمه"
                autoComplete="given-name"
              />

              {showCompliment &&
                formData.name.trim().length >= 2 && (
                  <div className="inline-compliment">
                    چه اسم قشنگی داری! خوشحالم که همراهتم ♡
                  </div>
                )}

            </div>
          )}

          {/* ================================== */}
          {/* مرحله جنسیت */}
          {/* ================================== */}

          {current.kind === "gender" && (
            <div className="answer-area">

              <p className="field-hint">
                یکی از این دو گزینه رو انتخاب کن.
              </p>

              <div className="gender-grid">

                <button
                  type="button"
                  onClick={() =>
                    updateField("gender", "female")
                  }
                  className={`gender-card gender-card--female ${
                    isFemale ? "selected" : ""
                  }`}
                >

                  <span className="gender-avatar">
                    <img
                      src={femaleAvatar}
                      alt="آواتار خانم"
                    />
                  </span>

                  <b>خانم هستم</b>

                  <small>
                    راهنمایی متناسب با پوست خانم‌ها
                  </small>

                  {isFemale && (
                    <span className="selected-check">
                      ✓
                    </span>
                  )}

                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateField("gender", "male")
                  }
                  className={`gender-card gender-card--male ${
                    formData.gender === "male"
                      ? "selected"
                      : ""
                  }`}
                >

                  <span className="gender-avatar">
                    <img
                      src={maleAvatar}
                      alt="آواتار آقا"
                    />
                  </span>

                  <b>آقا هستم</b>

                  <small>
                    راهنمایی متناسب با پوست آقایان
                  </small>

                  {formData.gender === "male" && (
                    <span className="selected-check">
                      ✓
                    </span>
                  )}

                </button>

              </div>

            </div>
          )}

          {/* ================================== */}
          {/* مرحله تاریخ تولد */}
          {/* ================================== */}

          {current.kind === "birthDate" && (
            <div className="answer-area">

              <p className="field-hint">
                تاریخ تولدت رو به شمسی وارد کن.
              </p>

              <button
                type="button"
                className={`date-trigger ${
                  calendarOpen ? "active" : ""
                }`}
                onClick={openBirthdayPicker}
              >

                <CalendarDays
                  size={18}
                  className="date-trigger-icon"
                />

                <strong>{dateLabel}</strong>

                <span className="date-chevron">
                  ⌄
                </span>

              </button>

              {calendarOpen && (
                <div
                  className="birthday-modal-overlay"
                  onClick={closeBirthdayPicker}
                >

                  <div
                    className="birthday-modal"
                    onClick={(event) =>
                      event.stopPropagation()
                    }
                  >

                    <button
                      type="button"
                      className="birthday-modal-close"
                      onClick={closeBirthdayPicker}
                    >
                      ×
                    </button>

                    <h3>تاریخ تولد</h3>

                    <p className="birthday-subtitle">
                      تاریخ تولدت رو مشخص کن
                    </p>

                    <div className="birthday-wheel">

                      <div className="wheel-highlight" />

                      <WheelColumn
                        items={draftDays}
                        value={draftBirthDate.day}
                        onChange={(value) =>
                          updateDraftDate("day", value)
                        }
                      />

                      <WheelColumn
                        items={MONTHS.map((month, index) => ({
                          value: String(index + 1),
                          label: month,
                        }))}
                        value={draftBirthDate.month}
                        onChange={(value) =>
                          updateDraftDate("month", value)
                        }
                      />

                      <WheelColumn
                        items={years.map((year) => ({
                          value: String(year),
                          label: toPersianNumber(year),
                        }))}
                        value={draftBirthDate.year}
                        onChange={(value) =>
                          updateDraftDate("year", value)
                        }
                      />

                      <div className="wheel-column-labels">
                        <span>روز</span>
                        <span>ماه</span>
                        <span>سال</span>
                      </div>

                    </div>

                    <button
                      type="button"
                      className="birthday-confirm"
                      disabled={
                        !draftBirthDate.day ||
                        !draftBirthDate.month ||
                        !draftBirthDate.year
                      }
                      onClick={confirmBirthday}
                    >
                      تأیید
                    </button>

                  </div>

                </div>
              )}

              <div className="privacy-hint">
                تاریخ تولدت فقط برای شخصی‌سازی پیشنهادها استفاده می‌شه.
              </div>

            </div>
          )}

          {/* ================================== */}
          {/* انتخاب مسیر */}
          {/* ================================== */}

          {current.kind === "choice" && (
            <div className="answer-area">

              <p className="field-hint">
                یه مسیر رو انتخاب کن تا با هم شناخت بهتری از پوستت پیدا کنیم.
              </p>

              <div className="welcome-action-buttons">

                <button
                  type="button"
                  className="welcome-scan-button"
                  onClick={handleDirectScan}
                >

                  <span className="welcome-button-icon">
                    <Camera size={23} strokeWidth={1.8} />
                  </span>

                  <span className="welcome-button-text">

                    <strong>
                      بریم سراغ اسکن پوستم!
                    </strong>

                    <small>
                      با دوربین، پوستت رو بررسی کن و جزئیات بیشتری ببین.
                    </small>

                  </span>

                  <span className="welcome-button-arrow">
                    ←
                  </span>

                </button>

                <button
                  type="button"
                  className="welcome-questionnaire-button"
                  onClick={goNext}
                >

                  <span className="welcome-button-icon">
                    <ClipboardList size={23} strokeWidth={1.8} />
                  </span>

                  <span className="welcome-button-text">

                    <strong>
                      بدون دوربین، پوستم رو بشناس!
                    </strong>

                    <small>
                      با چند سؤال کوتاه، نیازهای پوستت رو بررسی کنیم.
                    </small>

                  </span>

                  <span className="welcome-button-arrow">
                    ←
                  </span>

                </button>

              </div>

            </div>
          )}

          {/* ================================== */}
          {/* شرایط بارداری و شیردهی */}
          {/* ================================== */}

          {current.kind === "wellbeing" && (
            <div className="answer-area">

              <p className="field-hint">
                می‌تونی هیچ‌کدوم، یکی یا هر دو گزینه رو فعال کنی.
              </p>

              <div className="toggle-list">

                <label
                  className={`wellness-option ${
                    formData.isPregnant ? "on" : ""
                  }`}
                >

                  <span className="wellness-copy">

                    <b>باردار هستم</b>

                    <small>
                      در دوران بارداری قرار دارم
                    </small>

                  </span>

                  <input
                    type="checkbox"
                    checked={formData.isPregnant}
                    onChange={(event) =>
                      updateField(
                        "isPregnant",
                        event.target.checked
                      )
                    }
                  />

                  <span className="switch-ui" />

                </label>

                <label
                  className={`wellness-option ${
                    formData.isBreastfeeding ? "on" : ""
                  }`}
                >

                  <span className="wellness-copy">

                    <b>در دوران شیردهی هستم</b>

                    <small>
                      در حال شیردهی به نوزاد هستم
                    </small>

                  </span>

                  <input
                    type="checkbox"
                    checked={formData.isBreastfeeding}
                    onChange={(event) =>
                      updateField(
                        "isBreastfeeding",
                        event.target.checked
                      )
                    }
                  />

                  <span className="switch-ui" />

                </label>

              </div>

              <div className="safety-note">
                این اطلاعات کمک می‌کنه پیشنهادهای ترکیبات فعال با احتیاط بیشتری بررسی بشن.
              </div>

            </div>
          )}

          {/* ================================== */}
          {/* سؤالات اصلی */}
          {/* ================================== */}

          {current.kind === "question" && (
            <div className="answer-area">

              <p className="field-hint">
                {current.question.hint}
              </p>

              {renderQuestion(current.question)}

              {current.question.type === "multi" &&
                current.question.max && (
                  <p className="selection-note">
                    حداکثر {current.question.max} گزینه؛
                    انتخاب‌شده:{" "}
                    {(formData[current.question.id] || []).length}
                  </p>
                )}

            </div>
          )}

          {/* ================================== */}
          {/* مرحله پایانی */}
          {/* ================================== */}

          {current.kind === "complete" && (
            <div className="answer-area final-area">

              <div className="complete-stamp">
                ✓
              </div>

              <h3>
                ممنون که با نلی همراه شدی!
              </h3>

              <p>
                پاسخ‌هات ثبت می‌شن تا بر اساس نیازها و عادت‌های خودت،
                مسیر مراقبت مناسب‌تری پیشنهاد بدیم.
              </p>

              <div className="summary-chips">

                <span>
                  {formData.name.trim() || "کاربر نلی"}
                </span>

                <span>
                  {isFemale ? "خانم" : "آقا"}
                </span>

                <span>
                  {formData.skinType || "نوع پوست نامشخص"}
                </span>

              </div>

              <p className="medical-note">
                این پرسش‌نامه جایگزین تشخیص پزشک نیست؛
                در صورت التهاب شدید یا مشکل پوستی مداوم،
                بهتره با متخصص پوست مشورت کنی.
              </p>

            </div>
          )}

          {/* ================================== */}
          {/* دکمه‌های ناوبری */}
          {/* ================================== */}

          <div
            className={`action-row ${
              current.kind === "complete"
                ? "action-row--complete"
                : ""
            }`}
          >

            {step > 0 && (
              <button
                type="button"
                className="back-button"
                onClick={goBack}
              >
                بازگشت
              </button>
            )}

            {current.kind !== "choice" && (
              <button
                type="button"
                className="continue-button"
                disabled={!canContinue()}
                onClick={goNext}
              >

                {current.kind === "complete"
                  ? "مشاهده نتیجه تحلیل"
                  : "ادامه"}

                <span>←</span>

              </button>
            )}

          </div>

        </div>

        <footer className="panel-footer">
          <div className="footer-brand">
            <span className="footer-brand-mark" aria-hidden="true">
              <Sparkles size={19} strokeWidth={1.8} />
            </span>
            <div className="footer-brand-copy">
              <strong>NELY SKINCARE</strong>
              <span>همراه هوشمند مراقبت از پوست</span>
            </div>
          </div>

          <div className="footer-note">
            <ShieldCheck size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>پیشنهادها با توجه به پاسخ‌های تو شخصی‌سازی می‌شن.</span>
          </div>

          <div className="footer-bottom">
            <span>با عشق برای شناخت بهتر پوست تو</span>
            <span className="footer-copyright">© NELY</span>
          </div>
        </footer>

      </section>

    </main>
  );
}
