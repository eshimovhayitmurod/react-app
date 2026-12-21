import type { FocusEventHandler, RefObject } from 'react';
import { ClipboardEvent, FC, KeyboardEvent, memo, useMemo } from 'react';
import { otpInputClass } from '../lib/classNames/otp';
import { FormControlSize } from '../types';
type InputRefs = RefObject<(HTMLInputElement | null)[]>;
interface InputProps {
   ariaLabel?: string;
   background?: string;
   dataCY?: string;
   disabled?: boolean;
   error?: string;
   index: number;
   inputRefs: InputRefs;
   name?: string;
   onChange: (index: number, value: string) => void;
   onFocus?: FocusEventHandler<HTMLInputElement>;
   onKeyDown: (index: number, event: KeyboardEvent<HTMLInputElement>) => void;
   onPaste: (event: ClipboardEvent<HTMLInputElement>) => void;
   placeholder?: string;
   size: FormControlSize;
   type?: 'number' | 'text';
   value: string;
}
const Input: FC<InputProps> = memo(
   ({
      ariaLabel,
      background = '(--color-input-bg-color)',
      dataCY,
      disabled = false,
      error,
      index,
      inputRefs,
      name,
      onChange,
      onFocus,
      onKeyDown,
      onPaste,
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
            onChange={event => onChange(index, event.target.value)}
            onFocus={onFocus}
            onKeyDown={event => onKeyDown(index, event)}
            onPaste={onPaste}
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
export default Input;
