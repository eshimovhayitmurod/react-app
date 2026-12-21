import { OTPInputProps } from '@shared/components/forms/types';
import type { RefObject } from 'react';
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
import { otpContainerClass } from '../lib/classNames/otp';
import Input from './Input';
type InputRefs = RefObject<(HTMLInputElement | null)[]>;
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
                  ariaLabel={ariaLabel}
                  background={background}
                  dataCY={dataCY}
                  disabled={disabled}
                  error={error}
                  index={index}
                  inputRefs={inputRefs}
                  key={index}
                  name={name}
                  onChange={__onChange}
                  onFocus={onFocus}
                  onKeyDown={__onKeyDown}
                  onPaste={__onPaste}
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
