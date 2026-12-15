import clsx from 'clsx';
export const inputContainerClass = ({
   background = '(--color-input-bg-color)',
   disabled = false,
   error = false,
   size = 'md',
}) => {
   return clsx(
      'w-full flex border-1',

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
         'h-11 rounded-[10px]': !size || size === 'md',
         'h-12 rounded-[12px]': size === 'lg',
         'h-10 rounded-[9px]': size === 'sm',
      },
   );
};
export const inputClass = ({
   clearable = false,
   disabled = false,
   loading = false,
   size = 'md',
}) => {
   const hasAppendIcon = loading || (clearable && !disabled);
   const width = !hasAppendIcon
      ? 'w-full'
      : size === 'sm'
        ? 'w-[calc(100%-38px)]'
        : size === 'lg'
          ? 'w-[calc(100%-42px)]'
          : 'w-[calc(100%-40px)]';
   const paddingRight = hasAppendIcon
      ? 'pl-0'
      : !size || size === 'md'
        ? 'pr-3.75'
        : size === 'lg'
          ? 'pr-4.5'
          : 'pr-3';
   const inputClass = clsx(
      'h-full disabled:cursor-default border-none outline-none focus:outline-none font-medium',

      'bg-transparent',

      'text-(--input-color)',
      'disabled:text-(--input-disabled-color)',

      'placeholder:text-(--input-placeholder-color)',

      width,
      paddingRight,

      {
         'pl-3.75 text-[16px] rounded-[10px]': !size || size === 'md',
         'pl-3.75 text-[17px] rounded-[10px]': size === 'lg',
         'pl-3 text-[15px] rounded-[9px]': size === 'sm',
      },
   );
   return inputClass;
};
export const inputSuffixClass = ({ size = 'md' }) => {
   const width = size === 'sm' ? 'w-9.5' : size === 'lg' ? 'w-10.5' : 'w-10';
   return clsx(
      'h-full flex items-center justify-center rounded-[20px] select-none',
      width,
   );
};
