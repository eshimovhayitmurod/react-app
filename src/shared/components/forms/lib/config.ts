type MaskConfig = {
   mask: string | Array<{ mask: string }>;
   transform: (value: string) => string;
   value: string;
};
export const maskTypes = [
   {
      mask: '+998 (00) 000 00 00',
      value: 'phone',
      transform: value => {
         const cleaned = value.replace(/\D/g, '');
         const newValue =
            cleaned === '998' ? '' : value.replace(/\)|\(| /g, '');
         return newValue;
      },
   },
   {
      mask: '00000000000000000000',
      transform: value => value,
      value: 'account',
   },
   {
      mask: '000000000',
      transform: value => value,
      value: 'tin',
   },
   {
      mask: '00000',
      transform: value => value,
      value: 'mfo',
   },
   {
      mask: 'aa 0000000',
      transform: value => value.replace(' ', '').toUpperCase(),
      value: 'passport',
   },
   {
      mask: '00000000000000',
      transform: value => value,
      value: 'pinfl',
   },
   {
      mask: 'MM/00',
      transform: value => value,
      value: 'card-expire',
   },
   {
      mask: '0000 0000 0000 0000',
      transform: value => value.replace(/ /g, ''),
      value: 'card',
   },
   {
      mask: [{ mask: '00 a 000 aa' }, { mask: '00 000 aaa' }],
      transform: value => value.toUpperCase(),
      value: 'transport-number',
   },
] as const satisfies readonly MaskConfig[];
export const maskTypesList = maskTypes.map(type => type?.value);
export const switchInputSizeClasses = {
   lg: {
      wrapper: 'h-8 w-14 min-w-14 rounded-[18px]',
      label: 'rounded-[18px]',
      thumb: 'size-6 rounded-xl',
   },
   md: {
      wrapper: 'h-7 w-12 min-w-12 rounded-[14px]',
      label: 'rounded-[14px]',
      thumb: 'size-5 rounded-[10px]',
   },
   sm: {
      wrapper: 'h-6 w-10 min-w-10 rounded-xl',
      label: 'rounded-xl',
      thumb: 'size-4 rounded-lg',
   },
};
import { FormControlSize } from '../types';
export const checkboxInputSizeClasses: Record<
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
export const labelSizeClasses = {
   lg: 'text-[16px] pb-[4px]',
   md: 'text-[14px] pb-[3px]',
   sm: 'text-[12px] pb-[2px]',
};
