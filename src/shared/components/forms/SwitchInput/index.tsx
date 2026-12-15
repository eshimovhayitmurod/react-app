import { ChangeEvent, FC, memo, useId } from 'react';
import ErrorMessage from '../components/ErrorMessage';
import { containerClass } from '../lib/classNames';
import { switchInputSizeClasses } from '../lib/config';
import { SwitchInputProps } from '../types';
const SwitchInput: FC<SwitchInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      disabled = false,
      error,
      id: innerId,
      name,
      onChange,
      ref,
      size = 'md',
      value = false,
   }) => {
      const id = useId();
      const errorId = useId();
      const currentId = innerId ? innerId : id;
      const classes = switchInputSizeClasses[size];
      const classNameOptions = {
         disabled: !!disabled,
         error: !!error,
         size,
      };
      const __onChange = (event: ChangeEvent<HTMLInputElement>) => {
         onChange?.(event.target.checked, { event });
      };
      return (
         <div className={containerClass(classNameOptions)}>
            <div
               className={`block cursor-pointer overflow-hidden ${classes.wrapper}`}
            >
               <input
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={!!error}
                  aria-label={ariaLabel}
                  checked={value}
                  className='peer hidden'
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
                  className={`switch-input block size-full cursor-pointer bg-(--switch-track-color) p-1 hover:bg-(--switch-track-hover-color) peer-checked:bg-(--switch-track-checked-color) peer-checked:hover:bg-(--switch-track-checked-color) peer-checked:[&>span]:translate-x-full ${classes.label}`}
                  htmlFor={currentId}
                  tabIndex={-1}
               >
                  <span
                     className={`block bg-(--switch-thumb-color) transition-[transform,background-color] duration-400 ease-[ease] ${classes.thumb}`}
                  ></span>
               </label>
            </div>
            <ErrorMessage size={size} id={errorId} error={error} />
         </div>
      );
   },
);
export default SwitchInput;
