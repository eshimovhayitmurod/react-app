import { OTPInputProps } from '@shared/components/forms/types';
import type { FocusEventHandler, RefObject } from 'react';
import {
   ClipboardEvent,
   FC,
   KeyboardEvent,
   memo,
   useCallback,
   useEffect,
   useMemo,
   useRef,
} from 'react';
import { otpContainerClass, otpInputClass } from '../lib/classNames/otp';
import { FormControlSize } from '../types';
type InputRefs = RefObject<(HTMLInputElement | null)[]>;
interface InputProps {
   __onChange: (index: number, value: string) => void;
   __onFocus?: FocusEventHandler<HTMLInputElement>;
   __onKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void;
   __onPaste: (event: ClipboardEvent<HTMLInputElement>) => void;
   ariaLabel?: string;
   background?: string;
   dataCY?: string;
   disabled?: boolean;
   error?: string;
   index: number;
   inputRefs: InputRefs;
   name?: string;
   placeholder?: string;
   size: FormControlSize;
   type?: 'number' | 'text';
   value: string;
}
const Input: FC<InputProps> = memo(
   ({
      __onChange,
      __onFocus,
      __onKeyDown,
      __onPaste,
      ariaLabel,
      background = '(--color-input-bg-color)',
      dataCY,
      disabled = false,
      error,
      index,
      inputRefs,
      name,
      placeholder,
      size,
      type,
      value,
   }) => {
      const classNameOptions = {
         background,
         disabled: !!disabled,
         error: !!error,
         size,
      };
      const Placeholder = useMemo(() => {
         const Placeholder = placeholder
            ? placeholder.slice(index, index + 1)
            : undefined;
         return Placeholder;
      }, [placeholder, index]);
      const ariaInvalid = useMemo(
         () => typeof error === 'string' && !!error,
         [error],
      );
      const AriaLabel = useMemo(() => {
         const isValid = typeof ariaLabel === 'string' && ariaLabel;
         const AriaLabel = isValid ? ariaLabel + ' ' + (index + 1) : undefined;
         return AriaLabel;
      }, [ariaLabel, index]);
      const DataCY = useMemo(() => {
         const isValid = typeof dataCY === 'string' && dataCY;
         const DataCY = isValid ? dataCY + ' ' + (index + 1) : undefined;
         return DataCY;
      }, [dataCY, index]);
      const Name = useMemo(() => {
         const isValid = typeof name === 'string' && name;
         const Name = isValid ? name + ' ' + (index + 1) : undefined;
         return Name;
      }, [name, index]);
      return (
         <input
            aria-invalid={ariaInvalid}
            aria-label={AriaLabel}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            className={otpInputClass(classNameOptions)}
            data-cy={DataCY}
            disabled={disabled}
            inputMode={type === 'number' ? 'numeric' : 'text'}
            key={index}
            maxLength={1}
            name={Name}
            onChange={event => __onChange(index, event.target.value)}
            onFocus={__onFocus}
            onKeyDown={event => __onKeyDown(index, event)}
            onPaste={__onPaste}
            placeholder={Placeholder}
            type='text'
            value={value}
            ref={node => {
               inputRefs.current[index] = node;
            }}
         />
      );
   },
);
const OTPInput: FC<OTPInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      autoFocus = false,
      background = '(--color-input-bg-color)',
      disabled = false,
      error = '',
      id,
      length = 6,
      name,
      onChange,
      onComplete,
      onFocus,
      placeholder = '',
      size = 'sm',
      type = 'text',
      value,
   }) => {
      const inputRefs: InputRefs = useRef<(HTMLInputElement | null)[]>([]);
      const digits = useMemo(() => {
         return Array.from({ length }, (_, index) => value?.[index] ?? '');
      }, [length, value]);
      const Placeholder = useMemo(() => {
         const isValid = typeof placeholder === 'string' && placeholder;
         const isFull = placeholder?.length > 0;
         const Placeholder =
            isValid && isFull ? placeholder.slice(0, length) : '';
         return Placeholder;
      }, [placeholder, length]);
      const updateValue = useCallback(
         (nextValue: string) => {
            const sanitized = (
               type === 'number' ? nextValue.replace(/\D/g, '') : nextValue
            ).slice(0, length);
            onChange?.(sanitized);
            if (sanitized?.length === length) {
               onComplete?.(sanitized);
            }
         },
         [length, type, onChange, onComplete],
      );
      const focusInput = useCallback((index: number) => {
         inputRefs.current[index]?.focus();
      }, []);
      const __onChange = useCallback(
         (index: number, inputValue: string) => {
            const sanitized = (
               type === 'number' ? inputValue.replace(/\D/g, '') : inputValue
            ).replace(/\ /g, '');
            if (!sanitized) {
               const next = [...digits];
               next[index] = '';
               const newValue = next.join('');
               updateValue(newValue);
               return;
            }
            const chars = Array.from(sanitized);
            const next = [...digits];
            chars.forEach((char, offset) => {
               const targetIndex = index + offset;
               if (targetIndex < length) {
                  next[targetIndex] = char;
               }
            });
            const newValue = next.join('');
            updateValue(newValue);
            const nextIndex = Math.min(newValue.length, length - 1);
            focusInput(nextIndex);
         },
         [digits, updateValue, type, focusInput, length],
      );
      const __onKeyDown = (
         index: number,
         event: KeyboardEvent<HTMLInputElement>,
      ) => {
         if (event.key === 'Backspace') {
            if (digits[index]) {
               const next = [...digits];
               next[index] = '';
               updateValue(next.join(''));
            } else if (index > 0) {
               const next = [...digits];
               next[index - 1] = '';
               updateValue(next.join(''));
               focusInput(index - 1);
            }
         }
         if (event.key === 'ArrowLeft' && index > 0) {
            focusInput(index - 1);
         }
         if (event.key === 'ArrowRight' && index < length - 1) {
            focusInput(index + 1);
         }
      };
      const __onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
         event.preventDefault();
         const pasted = event.clipboardData.getData('text');
         updateValue(pasted);
         const sanitized =
            type === 'number' ? pasted.replace(/\D/g, '') : pasted;
         focusInput(Math.min(sanitized.length, length - 1));
      };
      useEffect(() => {
         if (autoFocus) {
            focusInput(0);
         }
      }, [autoFocus, focusInput]);
      return (
         <div
            aria-label='One time password'
            className={otpContainerClass({ size })}
            id={id}
            role='group'
         >
            {digits.map((value, index) => (
               <Input
                  __onChange={__onChange}
                  __onFocus={onFocus}
                  __onKeyDown={__onKeyDown}
                  __onPaste={__onPaste}
                  ariaLabel={ariaLabel}
                  background={background}
                  dataCY={dataCY}
                  disabled={disabled}
                  error={error}
                  index={index}
                  inputRefs={inputRefs}
                  name={name}
                  placeholder={Placeholder}
                  size={size}
                  type={type}
                  value={value}
               />
            ))}
         </div>
      );
   },
);
export default OTPInput;
