import {
   FloatingFocusManager,
   FloatingOverlay,
   FloatingPortal,
   useTransitionStyles,
} from '@floating-ui/react';
import type { Dispatch, SetStateAction } from 'react';
import useMediaQuery from '../hooks/useMediaQuery';
import { dropdownMenuClass } from '../lib/classNames/dropdown';
import type { InputChangeHandler } from '../types';
import DayPicker from './DayPicker';
import type useDropdown from './useDropdown';
interface MenuProps extends Pick<
   ReturnType<typeof useDropdown>,
   'context' | 'floatingStyles' | 'getFloatingProps' | 'open' | 'refs'
> {
   calendar: Date;
   max?: Date;
   min?: Date;
   onChange?: InputChangeHandler;
   setCalendar: Dispatch<SetStateAction<Date>>;
   setOpen: Dispatch<SetStateAction<boolean>>;
}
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
                  ref={node => refs?.setFloating(node)}
                  style={{ ...floatingStyles, ...transitionStyles }}
                  className={dropdownMenuClass(
                     '[@media(max-width:576px)]:fixed! [@media(max-width:576px)]:left-3! [@media(max-width:576px)]:right-3! [@media(max-width:576px)]:top-auto! [@media(max-width:576px)]:bottom-3! [@media(max-width:576px)]:z-50 [@media(max-width:576px)]:w-auto! [@media(max-width:576px)]:max-w-none [@media(max-width:576px)]:rounded-[20px]! [@media(min-width:577px)]:transform-none! [@media(min-width:577px)]:opacity-100! [@media(min-width:577px)]:transition-none!',
                  )}
               >
                  <div className='rounded-[14px] py-3 px-3.5 [@media(max-width:576px)]:p-4 [@media(max-width:576px)]:pt-3'>
                     <div className='mx-auto mb-3 hidden h-1 w-16 rounded-full bg-[#d9d9d9] [@media(max-width:576px)]:block' />
                     <DayPicker
                        maxDate={max}
                        minDate={min}
                        value={calendar}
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
            </FloatingFocusManager>
         </FloatingPortal>
      )
   );
};
export default Menu;
