import clsx from 'clsx';
export const dropdownContainerClass = ({
   background = '(--color-input-bg-color)',
   disabled = false,
   error = false,
   size = 'md',
}) => {
   return clsx(
      'flex w-full border-1',

      `bg-${background}`,
      'has-[:disabled]:bg-(--color-input-disabled-bg-color)',

      'border-(--color-input-border-color)',
      {
         'hover:border-(--color-input-border-focus-color)': !error && !disabled,
         'border-(--color-input-border-error-color)': error,
         'focus-within:border-(--color-input-border-focus-color)':
            !error && !disabled,
      },

      {
         'h-11 rounded-[10px]': !size || size === 'md',
         'h-12 rounded-[12px]': size === 'lg',
         'h-10 rounded-[9px]': size === 'sm',
      },
   );
};
export const dropdownInputClass = ({ size = 'md', hasSuffix = false }) => {
   const suffixWidth =
      !size || size === 'md'
         ? 'w-[calc(100%-66px)]'
         : size === 'lg'
           ? 'w-[calc(100%-66px)]'
           : size === 'sm'
             ? 'w-[calc(100%-64px)]'
             : 'w-[calc(100%-66px)]';
   const noSuffixWidth =
      !size || size === 'md'
         ? 'w-[calc(100%-44px)]'
         : size === 'lg'
           ? 'w-[calc(100%-44px)]'
           : size === 'sm'
             ? 'w-[calc(100%-42px)]'
             : 'w-[calc(100%-44px)]';
   const width = hasSuffix ? suffixWidth : noSuffixWidth;
   return clsx(
      width,
      'h-full border-none outline-none font-medium',

      'bg-transparent',

      'text-(--color-input-color)',
      'disabled:text-(--color-input-disabled-color)',

      'placeholder:text-(--color-input-placeholder-color)',

      'disabled:cursor-default disabled:truncate',

      {
         'rounded-[10px] text-[16px] pl-3.75': !size || size === 'md',
         'rounded-[12px] text-[18px] pl-4.5': size === 'lg',
         'rounded-[9px] text-[16px] pl-3': size === 'sm',
      },
   );
};
export const dropdownTriggerClass = ({ size = 'md', hasSuffix = false }) => {
   const suffixWidth =
      size === 'md' || size === 'lg' || !size ? 'w-16' : 'w-15.5';
   const noSuffixWidth =
      size === 'md' || size === 'lg' || !size ? 'w-11' : 'w-10.5';
   const width = hasSuffix ? suffixWidth : noSuffixWidth;
   return clsx(
      width,
      'h-full flex items-center justify-center rounded-[20px] select-none',
   );
};
export const dropdownSuffixClass = ({ size = 'md' }) => {
   return clsx('flex items-center justify-center rounded-[20px] select-none', {
      'h-8 w-8': size === 'md' || size === 'lg' || !size,
      'h-7 w-7': size === 'sm',
   });
};
export const dropdownTriggerIconClass = ({ disabled = false, size = 'md' }) => {
   return clsx(
      'bg-transparent text-(--input-icon-color) rounded-full flex items-center justify-center outline-none border-none',
      {
         'cursor-pointer hover:bg-(--input-suffix-hover-and-focus-bg) focus:bg-(--input-suffix-hover-and-focus-bg)':
            !disabled,
      },
      {
         'h-8 w-8': size === 'md' || size === 'lg' || !size,
         'h-7 w-7': size === 'sm',
      },
   );
};
export const dropdownMenuClass = (className?: string) => {
   return clsx(
      className,
      'rounded-[14px] outline-none! bg-(--color-input-menu-bg-color) text-(--option-color) shadow-(--dropdown-menu-shadow)',
   );
};
