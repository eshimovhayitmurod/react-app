import clsx from 'clsx';
import { ChangeEvent, FC, memo, useId } from 'react';
import ErrorMessage from '../components/ErrorMessage';
import { containerClass } from '../lib/classNames';
import { checkboxInputSizeClasses } from '../lib/config';
import { CheckboxInputProps } from '../types';
const CheckboxInput: FC<CheckboxInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      disabled = false,
      error,
      id: innerId,
      name,
      onChange,
      ref,
      rounded = false,
      size = 'md',
      value = false,
   }) => {
      const id = useId();
      const errorId = useId();
      const currentId = innerId ? innerId : id;
      const currentSize = checkboxInputSizeClasses[size];
      const classNameOptions = {
         disabled: !!disabled,
         error: !!error,
         size,
      };
      const __onChange = (event: ChangeEvent<HTMLInputElement>) => {
         if (disabled) return;
         const value = event.target.checked;
         onChange?.(value, event ? { event } : undefined);
      };
      return (
         <div className={containerClass(classNameOptions)}>
            <div className='inline-flex items-center relative'>
               <style>{`
                  @keyframes check-bounce-15 {
                     50% { transform: scale(1.2); }
                  }
                  .animate-check-bounce {
                     animation: check-bounce-15 0.4s ease;
                  }
               `}</style>
               <input
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={!!error}
                  aria-label={ariaLabel}
                  checked={value}
                  className='sr-only'
                  data-cy={dataCY}
                  disabled={disabled}
                  id={currentId}
                  name={name}
                  onChange={__onChange}
                  ref={ref}
                  type='checkbox'
               />
               <label
                  aria-labelledby={currentId}
                  htmlFor={currentId}
                  tabIndex={-1}
                  className={clsx(
                     'group inline-flex items-center select-none [-webkit-tap-highlight-color:transparent]',
                     disabled
                        ? 'cursor-not-allowed opacity-60'
                        : 'cursor-pointer',
                  )}
               >
                  <span
                     className={clsx(
                        'relative inline-flex items-center justify-center border transition-all duration-200 ease-out transform-gpu',
                        rounded ? 'rounded-full' : 'rounded-sm',
                        currentSize.circle,
                        !disabled &&
                           'group-hover:border-(--input-border-focus-color)',
                        value
                           ? 'border-(--input-border-focus-color) bg-(--input-border-focus-color) animate-check-bounce'
                           : 'border-(--input-border-color) bg-(--input-bg-color)',
                        "before:content-[''] before:absolute before:inset-0 before:bg-(--input-border-focus-color) before:delay-200",
                        rounded ? 'before:rounded-full' : 'before:rounded-sm',
                        value
                           ? 'before:scale-[2.2] before:opacity-0 before:transition-all before:duration-600 before:ease-out'
                           : 'before:scale-0 before:opacity-100',
                     )}
                  >
                     <svg
                        viewBox='0 0 12 9'
                        className={clsx(
                           'relative z-10 fill-none stroke-white stroke-2 [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:16px] transition-all duration-300 delay-100 ease-out',
                           currentSize.svg,
                           value
                              ? '[stroke-dashoffset:0]'
                              : '[stroke-dashoffset:16px]',
                        )}
                     >
                        <polyline points='1 5 4 8 11 1' />
                     </svg>
                  </span>
               </label>
            </div>
            <ErrorMessage size={size} id={errorId} error={error} />
         </div>
      );
   },
);
export default CheckboxInput;
