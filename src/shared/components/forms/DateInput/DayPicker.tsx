import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
interface DayPickerProps {
   onChange?: (date: Date) => void;
   value?: Date;
   maxDate?: Date;
   minDate?: Date;
}
const DATE_PICKER_TEXTS = {
   en: {
      calendar: 'Calendar',
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      months: [
         'January',
         'February',
         'March',
         'April',
         'May',
         'June',
         'July',
         'August',
         'September',
         'October',
         'November',
         'December',
      ],
      weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
   },
   ru: {
      calendar: 'Календарь',
      previousMonth: 'Предыдущий месяц',
      nextMonth: 'Следующий месяц',
      months: [
         'Январь',
         'Февраль',
         'Март',
         'Апрель',
         'Май',
         'Июнь',
         'Июль',
         'Август',
         'Сентябрь',
         'Октябрь',
         'Ноябрь',
         'Декабрь',
      ],
      weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
   },
   uz: {
      calendar: 'Kalendar',
      previousMonth: 'Oldingi oy',
      nextMonth: 'Keyingi oy',
      months: [
         'Yanvar',
         'Fevral',
         'Mart',
         'Aprel',
         'May',
         'Iyun',
         'Iyul',
         'Avgust',
         'Sentabr',
         'Oktabr',
         'Noyabr',
         'Dekabr',
      ],
      weekdays: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'],
   },
   'uz-cyrillic': {
      calendar: 'Тақвим',
      previousMonth: 'Олдинги ой',
      nextMonth: 'Кейинги ой',
      months: [
         'Январ',
         'Феврал',
         'Март',
         'Апрел',
         'Май',
         'Июн',
         'Июл',
         'Август',
         'Сентябр',
         'Октябр',
         'Ноябр',
         'Декабр',
      ],
      weekdays: ['Ду', 'Се', 'Чо', 'Па', 'Жу', 'Ша', 'Як'],
   },
} as const;
const isSameDay = (a: Date, b: Date): boolean =>
   a.getFullYear() === b.getFullYear() &&
   a.getMonth() === b.getMonth() &&
   a.getDate() === b.getDate();
const compareDays = (a: Date, b: Date): number =>
   new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() -
   new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
export const DayPicker: React.FC<DayPickerProps> = ({
   onChange,
   value = new Date(2027, 3, 12),
   maxDate,
   minDate,
}) => {
   const { i18n } = useTranslation();
   const language = i18n.resolvedLanguage ?? i18n.language;
   const labels =
      language === 'en'
         ? DATE_PICKER_TEXTS.en
         : language === 'ru'
           ? DATE_PICKER_TEXTS.ru
           : language === 'uz-cyrillic'
             ? DATE_PICKER_TEXTS['uz-cyrillic']
             : DATE_PICKER_TEXTS.uz;
   const weekdayNames = labels.weekdays;
   const [selectedDate, setSelectedDate] = useState<Date>(value);
   const [viewYear, setViewYear] = useState<number>(value.getFullYear());
   const [viewMonth, setViewMonth] = useState<number>(value.getMonth());
   const calendarDays = useMemo<(number | null)[]>(() => {
      const firstDayOfMonth =
         (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      return [
         ...Array<null>(firstDayOfMonth).fill(null),
         ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
      ];
   }, [viewYear, viewMonth]);
   const prevMonth = () => {
      if (viewMonth === 0) {
         setViewMonth(11);
         setViewYear(y => y - 1);
      } else {
         setViewMonth(m => m - 1);
      }
   };
   const nextMonth = () => {
      if (viewMonth === 11) {
         setViewMonth(0);
         setViewYear(y => y + 1);
      } else {
         setViewMonth(m => m + 1);
      }
   };
   const canGoToPreviousMonth =
      !minDate || compareDays(new Date(viewYear, viewMonth, 0), minDate) >= 0;
   const canGoToNextMonth =
      !maxDate ||
      compareDays(new Date(viewYear, viewMonth + 1, 1), maxDate) <= 0;
   const selectDay = (day: number) => {
      const nextDate = new Date(viewYear, viewMonth, day);
      if (
         (minDate && compareDays(nextDate, minDate) < 0) ||
         (maxDate && compareDays(nextDate, maxDate) > 0)
      ) {
         return;
      }
      setSelectedDate(nextDate);
      onChange?.(nextDate);
   };
   return (
      <div
         aria-label={labels.calendar}
         className='w-70 border-0 bg-transparent font-sans text-(--calendar-color) select-none'
         role='application'
      >
         <div className='m-0 flex items-center justify-between'>
            <h2 className='m-0 pl-1 text-lg font-bold capitalize'>
               {labels.months[viewMonth]} {viewYear}
            </h2>
            <div className='flex gap-1.5 items-center'>
               <button
                  aria-label={labels.previousMonth}
                  className='flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-[18px] border-0 bg-(--calendar-nav-bg-color) p-0 text-[15px] font-medium text-(--calendar-muted-color) outline-none! hover:bg-(--calendar-highlight-bg-color) hover:text-(--calendar-highlight-text-color) focus:bg-(--calendar-highlight-bg-color) focus:text-(--calendar-highlight-text-color) disabled:cursor-not-allowed disabled:hover:bg-(--calendar-nav-bg-color) disabled:hover:text-(--calendar-muted-color) disabled:focus:bg-(--calendar-nav-bg-color) disabled:focus:text-(--calendar-muted-color)'
                  disabled={!canGoToPreviousMonth}
                  onClick={prevMonth}
                  type='button'
               >
                  <svg
                     fill='none'
                     height='18'
                     stroke='currentColor'
                     strokeLinecap='round'
                     strokeLinejoin='round'
                     strokeWidth='2.5'
                     viewBox='0 0 24 24'
                     width='18'
                  >
                     <polyline
                        points='15 18 9 12 15 6'
                        className='mr-0.5 mt-0.5'
                     />
                  </svg>
               </button>
               <button
                  aria-label={labels.nextMonth}
                  className='flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-[18px] border-0 bg-(--calendar-nav-bg-color) p-0 text-[15px] font-medium text-(--calendar-muted-color) outline-none! hover:bg-(--calendar-highlight-bg-color) hover:text-(--calendar-highlight-text-color) focus:bg-(--calendar-highlight-bg-color) focus:text-(--calendar-highlight-text-color) disabled:cursor-not-allowed disabled:hover:bg-(--calendar-nav-bg-color) disabled:hover:text-(--calendar-muted-color) disabled:focus:bg-(--calendar-nav-bg-color) disabled:focus:text-(--calendar-muted-color)'
                  disabled={!canGoToNextMonth}
                  onClick={nextMonth}
                  type='button'
               >
                  <svg
                     fill='none'
                     height='18'
                     stroke='currentColor'
                     strokeLinecap='round'
                     strokeLinejoin='round'
                     strokeWidth='2.5'
                     viewBox='0 0 24 24'
                     width='18'
                  >
                     <polyline
                        points='9 18 15 12 9 6'
                        className='ml-0.5 mt-0.5'
                     />
                  </svg>
               </button>
            </div>
         </div>
         <div className='grid grid-cols-7 text-center'>
            {weekdayNames.map(day => (
               <div
                  className='flex h-10 w-10 cursor-default items-center justify-center p-0 text-sm font-medium capitalize text-(--calendar-muted-color)'
                  key={day}
               >
                  {day}
               </div>
            ))}
         </div>
         <div className='grid grid-cols-7 place-items-center'>
            {calendarDays.map((day, idx) => {
               if (day === null) {
                  return <div key={`empty-${idx}`} className='h-10 w-10' />;
               }
               const date = new Date(viewYear, viewMonth, day);
               const isSelected = isSameDay(date, selectedDate);
               const isDisabled =
                  (minDate !== undefined && compareDays(date, minDate) < 0) ||
                  (maxDate !== undefined && compareDays(date, maxDate) > 0);
               const isWeekend = date.getDay() === 0 || date.getDay() === 6;
               return (
                  <button
                     aria-pressed={isSelected}
                     disabled={isDisabled}
                     key={day}
                     onClick={() => selectDay(day)}
                     type='button'
                     className={`m-px flex h-9.5 w-9.5 cursor-pointer outline-none! items-center justify-center rounded-[19px] border-0 bg-transparent p-0 text-sm font-medium hover:bg-(--calendar-highlight-bg-color) hover:text-(--calendar-highlight-text-color) aria-pressed:bg-(--calendar-highlight-bg-color) aria-pressed:text-(--calendar-highlight-text-color) disabled:cursor-not-allowed disabled:bg-transparent disabled:text-(--calendar-muted-color) disabled:hover:bg-transparent disabled:hover:text-(--calendar-muted-color) ${
                        isWeekend && !isSelected
                           ? 'text-(--calendar-weekend-color)'
                           : ''
                     }`}
                  >
                     {day}
                  </button>
               );
            })}
         </div>
      </div>
   );
};
export default DayPicker;
