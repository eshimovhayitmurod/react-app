import { FormControlSize } from '../types';
export const SIZE_STYLES: Record<
   FormControlSize,
   {
      circle: string;
      strikeTop: string;
      svg: string;
      text: string;
   }
> = {
   sm: {
      circle: 'size-5',
      strikeTop: 'after:top-[10px]',
      svg: 'w-2.5 h-2',
      text: 'text-sm ml-1.5',
   },
   md: {
      circle: 'size-6',
      strikeTop: 'after:top-[12px]',
      svg: 'w-3 h-[9px]',
      text: 'text-base ml-2',
   },
   lg: {
      circle: 'size-7',
      strikeTop: 'after:top-[14px]',
      svg: 'w-3.5 h-2.5',
      text: 'text-lg ml-2.5',
   },
};
