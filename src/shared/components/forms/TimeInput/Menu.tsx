import {
   FloatingFocusManager,
   FloatingOverlay,
   FloatingPortal,
   useTransitionStyles,
} from '@floating-ui/react';
import { useCallback } from 'react';
import { dropdownMenuClass } from '../classNames';
import useMediaQuery from '../hooks/useMediaQuery';
import type { FormInputProps } from '../types';
import Option from './Option';
import type useDropdown from './useDropdown';
type MenuProps = Pick<
   ReturnType<typeof useDropdown>,
   | 'activeIndex'
   | 'context'
   | 'floatingStyles'
   | 'getFloatingProps'
   | 'getItemProps'
   | 'open'
   | 'refs'
   | 'setActiveIndex'
   | 'setOpen'
> & {
   dataCY?: string;
   listRef: ReturnType<typeof useDropdown>['listRef'];
   onChange?: FormInputProps<HTMLInputElement>['onChange'];
   options: Array<{ label: string; value: string }>;
   value?: string;
};
const Menu = ({
   activeIndex,
   context,
   dataCY,
   floatingStyles,
   getFloatingProps,
   getItemProps,
   listRef,
   onChange,
   options = [],
   refs,
   setActiveIndex,
   setOpen,
   value,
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
   const onSelect = useCallback(
      (index: number) => {
         const value = options?.[index]?.value;
         onChange?.(value);
         setActiveIndex(null);
         setOpen(false);
      },
      [setActiveIndex, setOpen, options, onChange],
   );
   return (
      isMounted && (
         <FloatingPortal id={import.meta.env.VITE_FLOATING_UI_PORTAL_ID}>
            <FloatingOverlay className='hidden z-40 bg-[#00000066] [@media(max-width:576px)]:block' />
            <FloatingFocusManager context={context} modal={false}>
               <div
                  {...getFloatingProps({
                     onKeyDown(e) {
                        if (e.key === 'Enter' && activeIndex !== null) {
                           onSelect(activeIndex);
                        }
                     },
                  })}
                  className={dropdownMenuClass(
                     '[@media(max-width:576px)]:fixed! [@media(max-width:576px)]:left-3! [@media(max-width:576px)]:right-3! [@media(max-width:576px)]:top-auto! [@media(max-width:576px)]:bottom-3! [@media(max-width:576px)]:z-50 [@media(max-width:576px)]:w-auto! [@media(max-width:576px)]:max-w-none [@media(max-width:576px)]:rounded-[20px]! [@media(min-width:577px)]:transform-none! [@media(min-width:577px)]:opacity-100! [@media(min-width:577px)]:transition-none!',
                  )}
                  ref={node => refs?.setFloating(node)}
                  tabIndex={-1}
                  style={{
                     ...floatingStyles,
                     ...transitionStyles,
                     height: isMobile ? 500 : 192,
                  }}
               >
                  <div className='h-full rounded-[14px] py-1.5 overflow-hidden [@media(max-width:576px)]:flex [@media(max-width:576px)]:flex-col'>
                     <div className='mx-auto mb-3 hidden h-1 w-16 shrink-0 rounded-full bg-[#d9d9d9] [@media(max-width:576px)]:block' />
                     <div className='h-full px-1.5 [@media(max-width:576px)]:px-2 overflow-auto [@media(max-width:576px)]:h-auto! [@media(max-width:576px)]:min-h-0 [@media(max-width:576px)]:flex-1'>
                        {options.map((option, index = 0) => (
                           <Option
                              activeIndex={activeIndex}
                              dataCY={dataCY}
                              getItemProps={getItemProps}
                              index={index}
                              key={index}
                              listRef={listRef}
                              onSelect={onSelect}
                              option={option}
                              setActiveIndex={setActiveIndex}
                              value={value}
                           />
                        ))}
                     </div>
                  </div>
               </div>
            </FloatingFocusManager>
         </FloatingPortal>
      )
   );
};
export default Menu;
