import { FC, FocusEvent, memo, useId, useMemo, useRef, useState } from 'react';
import { IMask, IMaskInput } from 'react-imask';
import ClearButton from '../components/ClearButton';
import ErrorMessage from '../components/ErrorMessage';
import Spinner from '../components/Spinner';
import { containerClass } from '../lib/classNames';
import {
   inputClass,
   inputContainerClass,
   inputSuffixClass,
} from '../lib/classNames/input';
import { maskTypes, maskTypesList } from '../lib/config';
import { MaskInputProps } from '../types';
const MaskInput: FC<MaskInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      autoComplete,
      background = '(--color-input-bg-color)',
      clearable = false,
      disabled = false,
      error = '',
      id,
      loading = false,
      name,
      onBlur,
      onChange,
      onFocus,
      placeholder = '',
      ref: innerRef,
      size = 'md',
      type = 'phone',
      value = '',
   }) => {
      const errorId = useId();
      const ref = useRef(null);
      const currentRef = innerRef ? innerRef : ref;
      const [lazy, setLazy] = useState(true);
      const hasSuffix = useMemo(
         () => !!loading || (!!clearable && !disabled && value),
         [loading, clearable, disabled, value],
      );
      const classNameOptions = {
         background,
         clearable: !!clearable,
         disabled: !!disabled,
         error: !!error,
         loading: !!loading,
         size,
      };
      const newType = useMemo(
         () => (maskTypesList.includes(type) ? type : 'phone'),
         [type],
      );
      const inputMode = useMemo(
         () =>
            newType === 'passport' && value?.length < 2 ? 'text' : 'numeric',
         [newType, value],
      );
      const transform = useMemo(() => {
         const transform = maskTypes.find(
            type => type?.value === newType,
         )?.transform;
         return transform;
      }, [newType]);
      const maskProps = useMemo(() => {
         const maskConfig = maskTypes.find(
            type => type?.value === newType,
         )?.mask;
         if (Array.isArray(maskConfig)) {
            return {
               mask: [...maskConfig],
            };
         }
         return { mask: maskConfig ?? '' };
      }, [newType]);
      return (
         <div className={containerClass(classNameOptions)}>
            <div className={inputContainerClass(classNameOptions)}>
               <IMaskInput
                  {...maskProps}
                  {...(newType === 'card-expire'
                     ? {
                          autofix: true,
                          overwrite: true,
                          placeholderChar: '',
                          blocks: {
                             MM: {
                                from: 1,
                                mask: IMask.MaskedRange,
                                maxLength: 2,
                                to: 12,
                             },
                          },
                       }
                     : {})}
                  {...(newType === 'phone'
                     ? { lazy, placeholderChar: ' ' }
                     : {})}
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={!!error}
                  aria-label={ariaLabel}
                  autoComplete={autoComplete}
                  className={inputClass(classNameOptions)}
                  data-cy={dataCY}
                  disabled={!!disabled}
                  id={id}
                  inputMode={inputMode}
                  inputRef={currentRef}
                  name={name}
                  placeholder={placeholder}
                  type='text'
                  value={value}
                  onBlur={(e: FocusEvent<HTMLInputElement>) => {
                     setLazy(true);
                     if (typeof onBlur === 'function') {
                        onBlur(e);
                     }
                  }}
                  onFocus={(e: FocusEvent<HTMLInputElement>) => {
                     setLazy(false);
                     if (typeof onFocus === 'function') {
                        onFocus(e);
                     }
                  }}
                  onAccept={(value, _maskRef, event) => {
                     const inputValue = String(value);
                     onChange?.(transform?.(inputValue) ?? inputValue, event);
                  }}
               />
               {hasSuffix && (
                  <div className={inputSuffixClass(classNameOptions)}>
                     {loading ? (
                        <Spinner />
                     ) : (
                        <ClearButton onChange={onChange} ref={currentRef} />
                     )}
                  </div>
               )}
            </div>
            <ErrorMessage size={size} id={errorId} error={error} />
         </div>
      );
   },
);
export default MaskInput;
