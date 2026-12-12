import { useState } from 'react';

const persianMonths = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toPersianNumber(num) {
  return String(num).split('').map(d => persianNumbers[parseInt(d)] || d).join('');
}

export default function PersianDatePicker({ value, onChange }) {
  const [selectedYear, setSelectedYear] = useState(value?.year || 1370);
  const [selectedMonth, setSelectedMonth] = useState(value?.month || 1);
  const [selectedDay, setSelectedDay] = useState(value?.day || 1);

  // محاسبه محدوده سال‌ها (مثلاً از 1300 تا 1405)
  const currentYear = 1405;
  const years = [];
  for (let y = 1300; y <= currentYear; y++) {
    years.push(y);
  }

  // محاسبه تعداد روزهای ماه
  function getDaysInMonth(month, year) {
    if (month <= 6) return 31;
    if (month <= 11) return 30;
    // بهمن و اسفند - ساده‌سازی شده
    const isLeap = ((year - 1) % 33) % 4 === 0;
    return month === 12 && isLeap ? 30 : 29;
  }

  const daysInCurrentMonth = getDaysInMonth(selectedMonth, selectedYear);
  const days = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);

  function handleYearChange(e) {
    const year = parseInt(e.target.value);
    setSelectedYear(year);
    
    // بررسی اعتبار روز انتخاب شده
    const maxDay = getDaysInMonth(selectedMonth, year);
    const validDay = Math.min(selectedDay, maxDay);
    setSelectedDay(validDay);
    
    if (onChange) {
      onChange({ year, month: selectedMonth, day: validDay });
    }
  }

  function handleMonthChange(e) {
    const month = parseInt(e.target.value);
    setSelectedMonth(month);
    
    // بررسی اعتبار روز انتخاب شده
    const maxDay = getDaysInMonth(month, selectedYear);
    const validDay = Math.min(selectedDay, maxDay);
    setSelectedDay(validDay);
    
    if (onChange) {
      onChange({ year: selectedYear, month, day: validDay });
    }
  }

  function handleDayChange(e) {
    const day = parseInt(e.target.value);
    setSelectedDay(day);
    
    if (onChange) {
      onChange({ year: selectedYear, month: selectedMonth, day });
    }
  }

  return (
    <div className="persian-date-picker">
      <div className="date-picker-grid">
        <div className="date-picker-field">
          <label>سال</label>
          <select 
            className="date-select" 
            value={selectedYear} 
            onChange={handleYearChange}
          >
            {years.map(year => (
              <option key={year} value={year}>
                {toPersianNumber(year)}
              </option>
            ))}
          </select>
        </div>

        <div className="date-picker-field">
          <label>ماه</label>
          <select 
            className="date-select" 
            value={selectedMonth} 
            onChange={handleMonthChange}
          >
            {persianMonths.map((month, index) => (
              <option key={index + 1} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>

        <div className="date-picker-field">
          <label>روز</label>
          <select 
            className="date-select" 
            value={selectedDay} 
            onChange={handleDayChange}
          >
            {days.map(day => (
              <option key={day} value={day}>
                {toPersianNumber(day)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
