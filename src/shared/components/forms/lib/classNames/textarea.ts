import clsx from 'clsx';
export const textareaContainerClass = ({
   background = '(--color-input-bg-color)',
   disabled = false,
   error = false,
   size = 'md',
}) => {
   return clsx(
      'w-full border-1',

      `bg-${background}`,
      'has-[:disabled]:bg-(--color-input-disabled-bg-color)',

      'border-(--color-input-border-color)',
      { 'border-(--color-input-border-error-color)': error && !disabled },
      {
         'hover:border-(--color-input-border-focus-color)': !disabled && !error,
         'focus-within:border-(--color-input-border-focus-color)':
            !disabled && !error,
      },

      {
         'rounded-[10px]': !size || size === 'md',
         'rounded-[12px]': size === 'lg',
         'rounded-[9px]': size === 'sm',
      },
   );
};
export const textareaClass = ({ size = 'md' }) => {
   return clsx(
      'w-full disabled:cursor-default border-none outline-none focus:outline-none font-medium block box-border field-sizing-content resize-none py-[10px] pr-[10px] pl-[15px]',

      'bg-transparent',

      'text-(--input-color)',
      'disabled:text-(--input-disabled-color)',

      'placeholder:text-(--input-placeholder-color)',

      'min-h-[95px] max-h-[350px]',
      {
         'text-[16px] rounded-[10px]': !size || size === 'md',
         'text-[18px] rounded-[10px]': size === 'lg',
         'text-[15px] rounded-[9px]': size === 'sm',
      },
   );
};
