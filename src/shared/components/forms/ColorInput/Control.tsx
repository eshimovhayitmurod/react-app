import type { FocusEvent, Ref } from 'react';
import { useId, useMemo } from 'react';
import { IMaskInput } from 'react-imask';
import ClearButton from '../components/ClearButton';
import ErrorMessage from '../components/ErrorMessage';
import Spinner from '../components/Spinner';
import { containerClass } from '../lib/classNames';
import {
   dropdownContainerClass,
   dropdownInputClass,
   dropdownTriggerClass,
   dropdownTriggerIconClass,
} from '../lib/classNames/dropdown';
import { FormInputProps } from '../types';
import type useDropdown from './useDropdown';
interface ControlProps extends Omit<FormInputProps<HTMLInputElement>, 'ref'> {
   ariaLabel?: string;
   background?: string;
   dataCY?: string;
   getReferenceProps: ReturnType<typeof useDropdown>['getReferenceProps'];
   ref?: Ref<HTMLInputElement>;
   refs: ReturnType<typeof useDropdown>['refs'];
}
const Control = ({
   ariaLabel,
   autoComplete,
   background = '(--color-input-bg-color)',
   clearable = false,
   disabled = false,
   error = '',
   getReferenceProps,
   id,
   loading = false,
   name,
   onBlur,
   onChange,
   onFocus,
   placeholder = '',
   ref,
   refs,
   size = 'md',
   value,
}: ControlProps) => {
   const errorId = useId();
   const hasSuffix = useMemo(
      () => Boolean(loading || (clearable && !disabled && value)),
      [loading, clearable, disabled, value],
   );
   const classNameOptions = {
      background,
      clearable: !!clearable,
      disabled: !!disabled,
      error: !!error,
      hasSuffix,
      loading: !!loading,
      size,
   };
   return (
      <div className={containerClass(classNameOptions)}>
         <div
            className={dropdownContainerClass(classNameOptions)}
            ref={node => refs?.setReference(node)}
         >
            <IMaskInput
               aria-describedby={error ? errorId : undefined}
               aria-invalid={!!error}
               aria-label={ariaLabel}
               autoComplete={autoComplete}
               className={dropdownInputClass(classNameOptions)}
               definitions={{ H: /[0-9a-fA-F]/ }}
               disabled={disabled}
               id={id}
               inputRef={ref}
               lazy={true}
               mask='#HHHHHHHH'
               name={name}
               onFocus={onFocus}
               overwrite={true}
               placeholder={placeholder}
               value={value}
               onAccept={(value, _maskRef, event) => {
                  onChange?.(String(value), event ? { event } : undefined);
               }}
               onBlur={(event: FocusEvent<HTMLInputElement>) => {
                  const value = event?.target?.value;
                  const newValue =
                     value?.length === 9
                        ? value
                        : value?.length >= 7
                          ? value.slice(0, 7)
                          : value?.length >= 4
                            ? value.slice(0, 4)
                            : '';
                  onChange?.(newValue, { event });
                  if (typeof onBlur === 'function') {
                     onBlur(event);
                  }
               }}
            />
            <div className={dropdownTriggerClass(classNameOptions)}>
               {hasSuffix &&
                  (loading ? (
                     <div className='w-6 h-6 flex items-center justify-center'>
                        <Spinner />
                     </div>
                  ) : (
                     <ClearButton onChange={onChange} ref={ref} />
                  ))}
               <div
                  {...getReferenceProps()}
                  className={dropdownTriggerIconClass(classNameOptions)}
               >
                  <div
                     className='border-2 w-5 h-5 rounded-lg border-(--color-input-trigger-border-color)'
                     style={{ backgroundColor: value }}
                  />
               </div>
            </div>
         </div>
         <ErrorMessage size={size} id={errorId} error={error} />
      </div>
   );
};
export default Control;
