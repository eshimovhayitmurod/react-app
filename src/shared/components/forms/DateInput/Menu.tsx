import {
   FloatingFocusManager,
   FloatingOverlay,
   FloatingPortal,
   useTransitionStyles,
} from '@floating-ui/react';
import type { Dispatch, SetStateAction } from 'react';
import { useMemo } from 'react';
import Calendar from 'react-calendar';
import { dropdownMenuClass } from '../classNames';
import useMediaQuery from '../hooks/useMediaQuery';
import Next from '../Icons/Next';
import Prev from '../Icons/Prev';
import type { FormInputProps } from '../types';
import type useDropdown from './useDropdown';
type MenuProps = Pick<
   ReturnType<typeof useDropdown>,
   'context' | 'floatingStyles' | 'getFloatingProps' | 'open' | 'refs'
> & {
   calendar: Date;
   max?: Date;
   min?: Date;
   onChange?: FormInputProps<HTMLInputElement>['onChange'];
   setCalendar: Dispatch<SetStateAction<Date>>;
   setOpen: Dispatch<SetStateAction<boolean>>;
};
const locales = {
   ru: {
      days: ['Во', 'По', 'Вт', 'Ср', 'Че', 'Пя', 'Су'],
      months: [
         'Январь',
         'Февраль',
         'Март',
         'Апреля',
         'Май',
         'Июнь',
         'Июль',
         'Август',
         'Сентябрь',
         'Октябрь',
         'Ноябрь',
         'Декабрь',
      ],
   },
   uz: {
      days: ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'],
      months: [
         'Yanvar',
         'Fevral',
         'Mart',
         'Aprel',
         'May',
         'Iyun',
         'Iyul',
         'Avgust',
         'Sentyabr',
         'Oktyabr',
         'Noyabr',
         'Dekabr',
      ],
   },
   en: {
      days: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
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
   },
};
const Menu = ({
   calendar,
   context,
   floatingStyles,
   getFloatingProps,
   max,
   min,
   onChange,
   refs,
   setCalendar,
   setOpen,
}: MenuProps) => {
   const { isMobile } = useMediaQuery();
   const { isMounted, styles: transitionStyles } = useTransitionStyles(
      context,
      {
         duration: isMobile ? 300 : 0,
         initial: { opacity: 0, transform: 'translateY(100%)' },
         open: { opacity: 1, transform: 'translateY(0)' },
      },
   );
   const language = 'en';
   const days = useMemo(() => {
      const days = locales?.[language]?.days ?? [];
      return days;
   }, [language]);
   const months = useMemo(() => {
      const months = locales?.[language]?.months ?? [];
      return months;
   }, [language]);
   return (
      isMounted && (
         <FloatingPortal id={import.meta.env.VITE_FLOATING_UI_PORTAL_ID}>
            <FloatingOverlay className='hidden z-40 bg-[#00000066] [@media(max-width:576px)]:block' />
            <FloatingFocusManager
               context={context}
               initialFocus={-1}
               modal={false}
            >
               <div
                  {...getFloatingProps()}
                  className={dropdownMenuClass(
                     '[@media(max-width:576px)]:fixed! [@media(max-width:576px)]:left-3! [@media(max-width:576px)]:right-3! [@media(max-width:576px)]:top-auto! [@media(max-width:576px)]:bottom-3! [@media(max-width:576px)]:z-50 [@media(max-width:576px)]:w-auto! [@media(max-width:576px)]:max-w-none [@media(max-width:576px)]:rounded-[20px]! [@media(min-width:577px)]:transform-none! [@media(min-width:577px)]:opacity-100! [@media(min-width:577px)]:transition-none!',
                  )}
                  ref={node => refs?.setFloating(node)}
                  style={{ ...floatingStyles, ...transitionStyles }}
               >
                  <div className='rounded-[14px] p-3 [@media(max-width:576px)]:p-4 [@media(max-width:576px)]:pt-3'>
                     <div className='mx-auto mb-3 hidden h-1 w-16 rounded-full bg-[#d9d9d9] [@media(max-width:576px)]:block' />
                     <div className='calendar-wrapper'>
                        <Calendar
                           formatMonth={(_: string | undefined, date: Date) =>
                              months[date.getMonth()]
                           }
                           maxDate={max}
                           minDate={min}
                           next2Label={null}
                           nextLabel={<Next />}
                           prev2Label={null}
                           prevLabel={<Prev />}
                           showNeighboringMonth={false}
                           value={calendar}
                           formatShortWeekday={(
                              _: string | undefined,
                              date: Date,
                           ) => {
                              const weekDay = days[date.getDay()];
                              return weekDay;
                           }}
                           navigationLabel={({
                              view,
                              label,
                              date,
                           }: {
                              date: Date;
                              label: string;
                              view: string;
                           }) => {
                              const month = months[date.getMonth()];
                              const newDate = date.getFullYear();
                              const monthLabel = `${month} ${newDate}`;
                              const isMonth = view === 'month';
                              const newLabel = isMonth ? monthLabel : label;
                              return newLabel;
                           }}
                           onChange={calendarValue => {
                              if (!(calendarValue instanceof Date)) return;
                              const calendar = calendarValue;
                              const date = String(
                                 calendar.getDate() || '',
                              ).padStart(2, '0');
                              const month = String(
                                 calendar.getMonth() + 1 || '',
                              ).padStart(2, '0');
                              const year = String(
                                 calendar.getFullYear() || '',
                              ).padStart(2, '0');
                              const value = `${year}-${month}-${date}`;
                              setCalendar(calendar);
                              setOpen(false);
                              onChange?.(value);
                           }}
                        />
                     </div>
                  </div>
               </div>
            </FloatingFocusManager>
         </FloatingPortal>
      )
   );
};
export default Menu;
