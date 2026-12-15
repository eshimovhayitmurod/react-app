import type { FC, InputHTMLAttributes } from 'react';
import { memo, useMemo } from 'react';
import ReactOtpInput from 'react-otp-input';
import ErrorMessage from '../components/ErrorMessage';
import { containerClass } from '../lib/classNames';
import { otpInputClass } from '../lib/classNames/otp';
import { OTPInputProps } from '../types';
const OTPInput: FC<OTPInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      autoFocus = false,
      disabled = false,
      error = '',
      id,
      length = 5,
      name,
      onChange,
      onFocus,
      placeholder = '',
      ref,
      size = 'md',
      value = '',
   }) => {
      const classNameOptions = { size, error: !!error, disabled };
      const currentPlaceholder = useMemo(() => {
         const parsedPlaceholder = String(placeholder).slice(0, length);
         const currentPlaceholder =
            parsedPlaceholder?.length === length ? parsedPlaceholder : '';
         return currentPlaceholder;
      }, []);
      return (
         <div id={id} ref={ref} className={containerClass(classNameOptions)}>
            <ReactOtpInput
               containerStyle='flex gap-2'
               numInputs={length}
               onChange={(value: string) => onChange?.(value)}
               placeholder={currentPlaceholder}
               shouldAutoFocus={autoFocus}
               value={value}
               renderInput={(
                  props: InputHTMLAttributes<HTMLInputElement>,
                  index: number,
               ) => {
                  return (
                     <input
                        {...props}
                        aria-label={
                           ariaLabel ? `${ariaLabel}_${index}` : undefined
                        }
                        className={otpInputClass(classNameOptions)}
                        data-cy={dataCY ? `${dataCY}_${index}` : undefined}
                        disabled={disabled}
                        name={name ? `${name}_${index}` : undefined}
                        onFocus={onFocus}
                     />
                  );
               }}
            />
            <ErrorMessage size={size} error={error} />
         </div>
      );
   },
);
export default OTPInput;
