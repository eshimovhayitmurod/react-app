import clsx from 'clsx';
export const uploaderGridContainer = () => {
   return clsx('grid grid-cols-1 gap-1');
};
export const uploaderWrapperClass = () => {
   return clsx(
      'border border-(--file-uploader-border-color) rounded-[14px] p-2',
   );
};
export const uploaderGridClass = () => {
   return clsx('grid grid-cols-1 gap-2');
};
export const uploaderClass = ({
   active = false,
   disabled = false,
   error = false,
}) => {
   const baseClass =
      'focus:outline-none min-h-[250px] flex items-center justify-center border-2 border-(--file-uploader-border-color) border-dashed rounded-xl p-6 text-center';
   const errorClass = error
      ? 'border-(--file-uploader-border-error-color)'
      : '';
   const activeClass = active
      ? 'bg-(--file-uploader-active-bg-color) border-(--file-uploader-border-focus-color)!'
      : '';
   const disabledClass = disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer hover:bg-(--file-uploader-active-bg-color) hover:border-(--file-uploader-border-focus-color) focus:bg-(--file-uploader-active-bg-color) focus:border-(--file-uploader-border-focus-color)';
   return clsx(baseClass, errorClass, activeClass, disabledClass);
};
export const uploaderGridContent = () => {
   return clsx('grid grid-cols-1 gap-2');
};
export const uploaderIconClass = () => {
   return clsx(
      'flex items-center justify-center text-(--file-uploader-subtitle-color) pb-3',
   );
};
export const uploaderMainTextClass = () => {
   return clsx('text-[20px] text-(--file-uploader-main-text-color)');
};
export const uploaderDescriptionText = () => {
   return clsx('text-(--file-uploader-subtitle-color) text-[13px]');
};
export const imageListClass = () => {
   return clsx(
      'grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
   );
};
export const fileListClass = () => {
   return clsx('grid grid-cols-1 gap-2');
};
