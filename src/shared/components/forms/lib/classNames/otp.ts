import clsx from 'clsx';
export const otpContainerClass = ({ size = 'md' }) => {
   return clsx('flex flex-wrap', {
      'gap-2': !size || size === 'md',
      'gap-[6px]': size === 'sm',
      'gap-[10px]': size === 'lg',
   });
};
export const otpInputClass = ({
   background = '(--color-input-bg-color)',
   disabled = false,
   error = false,
   size = 'md',
}) => {
   const backgroundClass =
      background === 'transparent'
         ? 'bg-transparent'
         : background === '(--color-input-bg-color)'
           ? 'bg-(--color-input-bg-color)'
           : `bg-[${background}]`;

   return clsx(
      'border-1 border-solid outline-none m-0 p-0',
      'text-center font-semibold',
      'disabled:cursor-default',

      backgroundClass,
      {
         'disabled:bg-(--color-input-disabled-bg-color)': disabled,
      },

      'text-(--input-color) disabled:text-(--input-disabled-color)',

      'border-(--color-input-border-color)',
      { 'border-(--color-input-border-error-color)': error && !disabled },
      { 'hover:border-(--color-input-border-focus-color)': !disabled },
      'focus:border-(--color-input-border-focus-color)',
      {
         'rounded-[12px] h-12 w-11! text-[18px]': !size || size === 'md',
         'rounded-[11px] h-10 w-9! text-[16px]': size === 'sm',
         'rounded-[13px] h-13 w-12! text-[20px]': size === 'lg',
      },
   );
};
