import clsx from 'clsx';
// CONTAINER
type containerType = { className?: string };
export const containerClass = (props: containerType) => {
   const className = props?.className;
   return clsx('', className);
};
// ERROR
export const errorClass = ({ size = 'md' }) => {
   return clsx('text-(--input-error-message-color) inline-block font-medium', {
      'text-[11px]': size === 'sm',
      'text-[12px]': !size || size === 'md',
      'text-[13px]': size === 'lg',
   });
};
// CLEAR BUTTON
export const clearButtonClass = () => {
   return clsx(
      'cursor-pointer outline-none items-center rounded-xl flex h-6 justify-center w-6',

      'hover:bg-(--input-suffix-hover-and-focus-bg) focus:bg-(--input-suffix-hover-and-focus-bg)',

      'text-(--input-suffix-color)',
   );
};
