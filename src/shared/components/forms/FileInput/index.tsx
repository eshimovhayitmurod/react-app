import { prettyFileSize } from '@shared/helpers/prettyData';
import { memo, useCallback, useMemo } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import ErrorMessage from '../components/ErrorMessage';
import Upload from '../Icons/Upload';
import { containerClass } from '../lib/classNames';
import { FormControlSize } from '../types';
import FileItem from './FileItem';
import ImageItem from './ImageItem';
type FileInputBaseProps = {
   accept?: Record<string, string[]>;
   disabled?: boolean;
   error?: string;
   maxFiles?: number;
   maxSize?: number;
   minSize?: number;
   name?: string;
   preview?: 'list' | 'image';
   size: FormControlSize;
};
type FileInputProps = FileInputBaseProps &
   (
      | {
           multiple: true;
           onChange?: (files: File[]) => void;
           value?: File[];
        }
      | {
           multiple?: false;
           onChange?: (file: File | null) => void;
           value?: File | null;
        }
   );
const FileInput = memo(
   ({
      accept,
      disabled = false,
      error = '',
      maxFiles = 10,
      maxSize = 20971520,
      minSize = 0,
      multiple,
      name,
      onChange,
      preview = 'list',
      size = 'md',
      value,
   }: FileInputProps) => {
      const { t } = useTranslation('common');
      const isError = !!error;
      const memoizedValue = useMemo(
         () => (Array.isArray(value) ? value : value ? [value] : []),
         [value],
      );
      const onFilesChange = useCallback(
         (files: File[]) => {
            if (multiple === true) {
               onChange?.(files);
            } else {
               onChange?.(files[0] ?? null);
            }
         },
         [multiple, onChange],
      );
      const effectiveMaxFiles = multiple ? maxFiles : 1;
      const isDisabled = useMemo(
         () => disabled || memoizedValue.length >= effectiveMaxFiles,
         [disabled, memoizedValue, effectiveMaxFiles],
      );
      const onDrop = useCallback(
         (files: File[]) => {
            if (!isDisabled) {
               const merged = multiple ? [...memoizedValue, ...files] : files;
               const unique = [];
               const seen = new Set();
               for (const f of merged) {
                  const key = f?.name + '_' + f?.size;
                  if (!seen.has(key)) {
                     seen.add(key);
                     unique.push(f);
                  }
               }
               const newValue = unique.slice(0, multiple ? maxFiles : 1);
               onFilesChange(newValue);
            }
         },
         [isDisabled, memoizedValue, maxFiles, multiple, onFilesChange],
      );
      const { getRootProps, getInputProps, isDragActive } = useDropzone({
         accept,
         disabled: isDisabled,
         maxFiles: effectiveMaxFiles,
         maxSize,
         minSize,
         multiple,
         onDrop,
         onDropRejected: (e: unknown) => {
            console.log('Rejected files:', e);
         },
      });
      const hasValue = useMemo(
         () => memoizedValue?.length > 0,
         [memoizedValue],
      );
      const maxFileSize = useMemo(() => prettyFileSize(maxSize), [maxSize]);
      const allowedFormats = useMemo(() => {
         const allowedFormats = Object.values(accept || {}).join(', ');
         return allowedFormats;
      }, [accept]);
      const uploaderClass = useMemo(() => {
         const baseClass =
            'focus:outline-none min-h-[250px] flex items-center justify-center border-2 border-(--file-uploader-border-color) border-dashed rounded-xl p-6 text-center';
         const errorClass = isError
            ? 'border-(--file-uploader-border-error-color)'
            : '';
         const activeClass = isDragActive
            ? 'bg-(--file-uploader-active-bg-color) border-(--file-uploader-border-focus-color)!'
            : '';
         const disabledClass = isDisabled
            ? 'opacity-50 cursor-not-allowed'
            : 'cursor-pointer hover:bg-(--file-uploader-active-bg-color) hover:border-(--file-uploader-border-focus-color) focus:bg-(--file-uploader-active-bg-color) focus:border-(--file-uploader-border-focus-color)';
         const uploaderClass = `${baseClass} ${errorClass} ${activeClass} ${disabledClass}`;
         return uploaderClass;
      }, [isDisabled, isError, isDragActive]);
      return (
         <div className={containerClass()}>
            <div className='grid grid-cols-1 gap-1'>
               <div className='border border-(--file-uploader-border-color) rounded-[14px] p-2'>
                  <div className='grid grid-cols-1 gap-2'>
                     <div {...getRootProps()} className={uploaderClass}>
                        <input {...getInputProps()} name={name} />
                        <div className='font-medium'>
                           {isDragActive ? (
                              <p className='text-[20px] text-(--file-uploader-main-text-color)'>
                                 {t('file_uploader.drop_here')}
                              </p>
                           ) : (
                              <div className='grid grid-cols-1 gap-2'>
                                 <div className='flex items-center justify-center text-(--file-uploader-subtitle-color) pb-3'>
                                    <Upload />
                                 </div>
                                 <p className='text-[20px] text-(--file-uploader-main-text-color)'>
                                    {t('file_uploader.click_or_drop')}
                                 </p>
                                 <p className='text-(--file-uploader-subtitle-color) text-[13px]'>
                                    {t('file_uploader.max_size', {
                                       size: maxFileSize,
                                    })}
                                 </p>
                                 {accept && (
                                    <p className='text-(--file-uploader-subtitle-color) text-[13px]'>
                                       {t('file_uploader.allowed_formats', {
                                          formats: allowedFormats,
                                       })}
                                    </p>
                                 )}
                              </div>
                           )}
                        </div>
                     </div>
                     {hasValue && preview === 'image' && (
                        <ul className='grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
                           {memoizedValue.map((file, index) => (
                              <ImageItem
                                 file={file}
                                 index={index}
                                 isEnabled={!disabled}
                                 key={file.name + '_' + file.size}
                                 onChange={onFilesChange}
                                 value={memoizedValue}
                              />
                           ))}
                        </ul>
                     )}
                     {hasValue && preview === 'list' && (
                        <div>
                           <ul className='grid grid-cols-1 gap-2'>
                              {memoizedValue.map((file, index) => (
                                 <FileItem
                                    isEnabled={!disabled}
                                    index={index}
                                    key={index}
                                    name={file?.name}
                                    onChange={onFilesChange}
                                    size={file?.size}
                                    value={memoizedValue}
                                 />
                              ))}
                           </ul>
                        </div>
                     )}
                  </div>
               </div>
               <ErrorMessage size={size} error={error} />
            </div>
         </div>
      );
   },
);
export default FileInput;
