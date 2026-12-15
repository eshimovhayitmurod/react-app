import { FC, memo, useId, useMemo, useRef } from 'react';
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
      type = 'tin',
      value = '',
   }) => {
      const errorId = useId();
      const ref = useRef(null);
      const currentRef = innerRef ? innerRef : ref;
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
      const inputMode = useMemo(
         () => (type === 'passport' && value?.length < 2 ? 'text' : 'numeric'),
         [type, value],
      );
      const newType = useMemo(
         () => (maskTypesList.includes(type) ? type : 'tin'),
         [type],
      );
      const transform = useMemo(() => {
         const transform = maskTypes.find(
            type => type?.value === newType,
         )?.transform;
         return transform;
      }, [newType]);
      const mask = useMemo(() => {
         const maskConfig =
            maskTypes.find(type => type?.value === newType)?.mask ??
            maskTypes[1].mask;
         const masks = Array.isArray(maskConfig)
            ? [...maskConfig]
            : [{ mask: maskConfig }];
         return new IMask.MaskedDynamic({ mask: masks });
      }, [newType]);
      return (
         <div className={containerClass(classNameOptions)}>
            <div className={inputContainerClass(classNameOptions)}>
               <IMaskInput
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={!!error}
                  aria-label={ariaLabel}
                  autoComplete={autoComplete}
                  className={inputClass(classNameOptions)}
                  data-cy={dataCY}
                  disabled={disabled}
                  id={id}
                  inputMode={inputMode}
                  inputRef={currentRef}
                  mask={mask}
                  name={name}
                  onBlur={onBlur}
                  onFocus={onFocus}
                  placeholder={placeholder}
                  type='text'
                  value={value}
                  onAccept={(value, _maskRef, event) => {
                     const inputValue = String(value);
                     onChange?.(
                        transform?.(inputValue) ?? inputValue,
                        event ? { event } : undefined,
                     );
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
