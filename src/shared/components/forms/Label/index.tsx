import clsx from 'clsx';
import { FC, memo } from 'react';
import { labelSizeClasses } from '../lib/config';
import { LabelProps } from '../types';
const Label: FC<LabelProps> = memo(
   ({ children, isRequired = false, htmlFor, size = 'md' }) => (
      <label
         htmlFor={htmlFor}
         className={clsx(
            `inline-flex items-center font-medium text-(--input-label-color) ${labelSizeClasses[size]}`,
         )}
      >
         {children}
         {isRequired && (
            <strong className='text-(--input-required-color) font-bold ml-1'>
               *
            </strong>
         )}
      </label>
   ),
);
export default Label;
