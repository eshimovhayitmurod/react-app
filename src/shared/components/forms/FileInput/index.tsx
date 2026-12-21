import { prettyFileSize } from '@shared/helpers/prettyData';
import {
   FC,
   memo,
   useCallback,
   useId,
   useMemo,
   type Ref,
   type RefCallback,
} from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import ErrorMessage from '../components/ErrorMessage';
import Upload from '../Icons/Upload';
import { containerClass } from '../lib/classNames';
import {
   fileListClass,
   imageListClass,
   uploaderClass,
   uploaderDescriptionText,
   uploaderGridClass,
   uploaderGridContainer,
   uploaderGridContent,
   uploaderIconClass,
   uploaderMainTextClass,
   uploaderWrapperClass,
} from '../lib/classNames/file';
import { FileInputProps } from '../types';
import FileItem from './FileItem';
import ImageItem from './ImageItem';
const FileInput: FC<FileInputProps> = memo(
   ({
      'aria-label': ariaLabel,
      'data-cy': dataCY,
      accept,
      disabled = false,
      error = '',
      id,
      maxFiles = 10,
      maxSize = 20971520,
      minSize = 0,
      multiple,
      name,
      onChange,
      preview = 'list',
      ref,
      size = 'md',
      value,
   }) => {
      const { t } = useTranslation('common');
      const errorId = useId();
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
         multiple: !!multiple && maxFiles > 1,
         onDrop,
         onDropRejected: (e: unknown) => {
            console.log('Rejected files:', e);
         },
      });
      const { dropzoneRef: inputRef, ...inputProps } = getInputProps({
         refKey: 'dropzoneRef',
      }) as ReturnType<typeof getInputProps> & {
         dropzoneRef: Ref<HTMLInputElement>;
      };
      const setInputRef = useCallback<RefCallback<HTMLInputElement>>(
         (node: HTMLInputElement | null) => {
            if (typeof inputRef === 'function') {
               inputRef(node);
            } else if (inputRef) {
               inputRef.current = node;
            }
            if (typeof ref === 'function') {
               const cleanup = ref(node);
               if (cleanup) {
                  return () => {
                     cleanup();
                     if (typeof inputRef === 'function') {
                        inputRef(null);
                     } else if (inputRef) {
                        inputRef.current = null;
                     }
                  };
               }
            } else if (ref) {
               ref.current = node;
            }
         },
         [inputRef, ref],
      );
      const hasValue = useMemo(
         () => memoizedValue?.length > 0,
         [memoizedValue],
      );
      const maxFileSize = useMemo(() => prettyFileSize(maxSize), [maxSize]);
      const allowedFormats = useMemo(() => {
         const allowedFormats = Object.values(accept || {}).join(', ');
         return allowedFormats;
      }, [accept]);
      return (
         <div className={containerClass()}>
            <div className={uploaderGridContainer()}>
               <div className={uploaderWrapperClass()}>
                  <div className={uploaderGridClass()}>
                     <div
                        {...getRootProps()}
                        className={uploaderClass({
                           active: isDragActive,
                           disabled: isDisabled,
                           error: isError,
                        })}
                     >
                        <input
                           {...inputProps}
                           aria-describedby={error ? errorId : undefined}
                           aria-label={ariaLabel}
                           data-cy={dataCY}
                           id={id}
                           name={name}
                           ref={setInputRef}
                        />
                        <div className='font-medium'>
                           {isDragActive ? (
                              <p className={uploaderMainTextClass()}>
                                 {t('file_uploader.drop_here')}
                              </p>
                           ) : (
                              <div className={uploaderGridContent()}>
                                 <div className={uploaderIconClass()}>
                                    <Upload />
                                 </div>
                                 <p className={uploaderMainTextClass()}>
                                    {t('file_uploader.click_or_drop')}
                                 </p>
                                 <p className={uploaderDescriptionText()}>
                                    {t('file_uploader.max_size', {
                                       size: maxFileSize,
                                    })}
                                 </p>
                                 {accept && (
                                    <p className={uploaderDescriptionText()}>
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
                        <ul className={imageListClass()}>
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
                           <ul className={fileListClass()}>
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
               <ErrorMessage size={size} error={error} id={errorId} />
            </div>
         </div>
      );
   },
);
export default FileInput;
