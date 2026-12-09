import {
   FloatingFocusManager,
   FloatingOverlay,
   FloatingPortal,
   useTransitionStyles,
} from '@floating-ui/react';
import { HexAlphaColorPicker } from 'react-colorful';
import { dropdownMenuClass } from '../classNames';
import useMediaQuery from '../hooks/useMediaQuery';
import type { FormInputProps } from '../types';
import type useDropdown from './useDropdown';
type MenuProps = Pick<
   ReturnType<typeof useDropdown>,
   'context' | 'floatingStyles' | 'getFloatingProps' | 'open' | 'refs'
> & {
   onChange?: FormInputProps<HTMLInputElement>['onChange'];
   value?: string;
};
const Menu = ({
   context,
   floatingStyles,
   getFloatingProps,
   onChange,
   refs,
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
                  <div className='rounded-[14px] p-3'>
                     <div className='mx-auto mb-3 hidden h-1 w-16 rounded-full bg-[#d9d9d9] [@media(max-width:576px)]:block' />
                     <div className='[@media(max-width:576px)]:flex [@media(max-width:576px)]:w-full [@media(max-width:576px)]:justify-center'>
                        <HexAlphaColorPicker
                           color={value}
                           onChange={(value: string) => onChange?.(value)}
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
