import { FC, memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { errorClass } from '../lib/classNames';
import { ErrorMessageProps } from '../types';
const ErrorMessage: FC<ErrorMessageProps> = memo(
   ({ error = '', size = 'md', id }) => {
      const { t } = useTranslation('validation');
      const isError = useMemo(() => !!error, [error]);
      return (
         isError && (
            <h5 id={id} className={errorClass({ size })} role='alert'>
               {t(error, { defaultValue: error })}
            </h5>
         )
      );
   },
);
export default ErrorMessage;
