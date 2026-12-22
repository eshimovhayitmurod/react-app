import { FC, memo, ReactNode } from 'react';
export interface AccordionProps {
   children: ReactNode;
   open: boolean;
}
const Accordion: FC<AccordionProps> = memo(({ children, open = false }) => (
   <div
      className='grid grid-rows-[0fr] overflow-hidden transition-[grid-template-rows] duration-400 data-[open=true]:grid-rows-[1fr]'
      data-open={open}
   >
      <div className='min-h-0'>{children}</div>
   </div>
));
export default Accordion;
