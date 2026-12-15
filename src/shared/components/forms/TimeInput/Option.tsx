import { memo, useMemo } from 'react';
import type useDropdown from './useDropdown';
interface OptionProps {
   activeIndex: ReturnType<typeof useDropdown>['activeIndex'];
   dataCY?: string;
   getItemProps: ReturnType<typeof useDropdown>['getItemProps'];
   index: number;
   listRef: ReturnType<typeof useDropdown>['listRef'];
   onSelect: (index: number) => void;
   option: { isDisabled?: boolean; label: string; value: string };
   setActiveIndex: ReturnType<typeof useDropdown>['setActiveIndex'];
   value?: string;
}
const Option = memo(
   ({
      activeIndex = 0,
      dataCY = '',
      getItemProps,
      index = 0,
      listRef,
      onSelect,
      option,
      setActiveIndex,
      value,
   }: OptionProps) => {
      const isDisabled = option?.isDisabled;
      const disabled = useMemo(() => !!isDisabled, [isDisabled]);
      const isFocused = useMemo(
         () => activeIndex === index && !disabled,
         [activeIndex, index, disabled],
      );
      const isSelected = useMemo(
         () => value === option?.value,
         [value, option],
      );
      const label = option?.label;
      const memoizedLabel = useMemo(() => {
         const isValid = ['string', 'number'].includes(typeof label) && label;
         const memoizedLabel = isValid ? label : '';
         return memoizedLabel;
      }, [label]);
      const background = useMemo(
         () => (isFocused ? 'var(--option-focus-bg-color)' : 'none'),
         [isFocused],
      );
      const width = useMemo(() => {
         const width = isSelected ? 'calc(100% - 24px)' : '100%';
         return width;
      }, [isSelected]);
      const dataCYName = useMemo(() => {
         const dataCYName = dataCY
            ? `${dataCY}-${String(option?.value)}`
            : undefined;
         return dataCYName;
      }, [dataCY, option?.value]);
      return (
         <div
            {...getItemProps({
               onClick: () => {
                  if (!disabled) {
                     onSelect(index);
                  }
               },
               onPointerMove: () => {
                  if (index !== activeIndex) {
                     setActiveIndex(index);
                  }
               },
            })}
            aria-disabled={disabled}
            aria-selected={isSelected}
            className='flex min-h-9 [@media(max-width:576px)]:min-h-11 h-auto w-full max-w-full items-center justify-between rounded-[7px] [@media(max-width:576px)]:rounded-[10px] border-none py-1 pr-2 pl-3 text-(--option-color) outline-none cursor-pointer aria-disabled:cursor-not-allowed aria-disabled:text-(--option-disabled-color)'
            data-cy={dataCYName}
            role='option'
            style={{ background }}
            tabIndex={-1}
            ref={node => {
               listRef.current[index] = node;
            }}
         >
            <div
               className='overflow-hidden select-none tabular-nums text-ellipsis whitespace-nowrap font-medium text-base'
               style={{ width }}
            >
               {memoizedLabel}
            </div>
            {isSelected ? (
               <div className='flex items-center justify-center'>
                  <svg height='24' viewBox='0 0 24 24' width='24'>
                     <path
                        fill='var(--option-check-color)'
                        d='M12,22A10,10,0,1,0,2,12,10,10,0,0,0,12,22ZM8.293,11.293a.9994.9994,0,0,1,1.414,0L11,12.5859,14.293,9.293a1,1,0,0,1,1.414,1.414l-4,4a.9995.9995,0,0,1-1.414,0l-2-2A.9994.9994,0,0,1,8.293,11.293Z'
                     />
                  </svg>
               </div>
            ) : null}
         </div>
      );
   },
);
export default Option;
