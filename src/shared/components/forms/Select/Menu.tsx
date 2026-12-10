import {
   FloatingFocusManager,
   FloatingOverlay,
   FloatingPortal,
   useTransitionStyles,
} from '@floating-ui/react';
import type { KeyboardEvent, RefObject } from 'react';
import { useCallback, useMemo } from 'react';
import useMediaQuery from '../hooks/useMediaQuery';
import InfiniteScroller from './InfiniteScroller';
import Loading from './Loading';
import LoadingMore from './LoadingMore';
import MenuHeader from './MenuHeader';
import NoOptions from './NoOptions';
import Option from './Option';
import { defaultFilter } from './constants';
import type {
   SelectFilter,
   SelectOption,
   SelectProps,
   SelectValue,
} from './types';
import type useDropdown from './useDropdown';
type MenuProps = Pick<
   ReturnType<typeof useDropdown>,
   | 'activeIndex'
   | 'context'
   | 'floatingStyles'
   | 'getFloatingProps'
   | 'getItemProps'
   | 'open'
   | 'refs'
   | 'setActiveIndex'
   | 'setOpen'
> & {
   CustomNoOptions?: SelectProps['NoOptions'];
   CustomOption?: SelectProps['Option'];
   dataCY?: string;
   filter: SelectFilter;
   getData: (filter: SelectFilter) => Promise<void>;
   hasMore?: boolean;
   inputRef: RefObject<HTMLInputElement | null>;
   multiple?: boolean;
   searchable?: boolean;
   listRef: ReturnType<typeof useDropdown>['listRef'];
   loading?: boolean;
   noOptionsMessage?: string;
   onChange?: (value: SelectValue) => void;
   options: SelectOption[];
   renderOptionType?: SelectProps['renderOptionType'];
   searchPlaceholder?: string;
   setFilter: (filter: SelectFilter) => void;
   type?: SelectProps['type'];
   value?: SelectValue;
};
const SEARCH_HEIGHT = 47;
const INDICATOR_HEIGHT = 12;
const DEFAULT_OPTION_HEIGHT = 44;
const Menu = ({
   CustomOption,
   activeIndex,
   context,
   dataCY = '',
   filter,
   floatingStyles,
   getData,
   getFloatingProps,
   getItemProps,
   hasMore = false,
   inputRef,
   multiple = false,
   searchable = true,
   listRef,
   loading = false,
   noOptionsMessage,
   CustomNoOptions,
   onChange,
   options,
   refs,
   renderOptionType,
   searchPlaceholder,
   setActiveIndex,
   setFilter,
   setOpen,
   type = 'select', // select | autocomplete
   value,
}: MenuProps) => {
   const { isMobile } = useMediaQuery();
   const hasData = useMemo(() => options?.length > 0, [options]);
   const search = filter?.search;
   const page = filter?.page;
   const memoizedSearchable = useMemo(() => {
      const memoizedSearchable = type === 'select' ? !!searchable : true;
      return memoizedSearchable;
   }, [searchable, type]);
   const optionsListHeight = useMemo(() => {
      const searchHeight = searchable ? SEARCH_HEIGHT : 0;
      const indicatorHeight = isMobile ? INDICATOR_HEIGHT : 0;
      const height = searchHeight + indicatorHeight;
      const optionsListHeight = `calc(100% - ${height}px)`;
      return optionsListHeight;
   }, [searchable, isMobile]);
   const maxHeight = useMemo(() => {
      const length = options?.length;
      const indicatorHeight = isMobile ? INDICATOR_HEIGHT : 0;
      const searchHeight = searchable ? SEARCH_HEIGHT : 0;
      const optionsMaxViewCount = isMobile ? 50 : 5;
      const optionsCount =
         (loading && page === 1) || length === 0
            ? 1
            : length < optionsMaxViewCount
              ? length
              : optionsMaxViewCount;
      const height =
         renderOptionType === 'default'
            ? CustomNoOptions && !hasData
               ? 80
               : DEFAULT_OPTION_HEIGHT
            : renderOptionType === 'sign'
              ? 74
              : DEFAULT_OPTION_HEIGHT;
      const optionsHeight = height * optionsCount + 2;
      const padding = 16;
      const estimateHeight =
         indicatorHeight + searchHeight + optionsHeight + padding;
      const maxHeight = isMobile
         ? `min(${estimateHeight}px, calc(100% - 56px))`
         : estimateHeight;
      return maxHeight;
   }, [
      CustomNoOptions,
      hasData,
      isMobile,
      loading,
      options,
      page,
      renderOptionType,
      searchable,
   ]);
   const isLoading = useMemo(() => {
      const isLoading = loading && page === 1;
      return isLoading;
   }, [loading, page]);
   const HasMore = useMemo(
      () => !!hasMore && type === 'autocomplete',
      [hasMore, type],
   );
   const loadMore = useCallback(() => {
      if (!loading && hasMore) {
         const newFilter = { search, page: page + 1 };
         getData(newFilter);
         setFilter(newFilter);
      }
   }, [page, getData, loading, search, setFilter, hasMore]);
   const onSelect = useCallback(
      (index: number) => {
         setOpen(false);
         setActiveIndex(null);
         const valueList = Array.isArray(value) ? value : [];
         const foundValue = options.find((_, order = 0) => order === index);
         if (!foundValue) return;
         const isSelected = valueList.some(
            value => value?.value === foundValue?.value,
         );
         const addedList = [...valueList, foundValue];
         const removedList = valueList.filter(
            value => value?.value !== foundValue?.value,
         );
         const multiValue = isSelected ? removedList : addedList;
         const newValue = multiple ? multiValue : foundValue;
         onChange?.(newValue);
         setFilter(defaultFilter);
         if (type === 'autocomplete') {
            getData(defaultFilter);
         }
      },
      [
         getData,
         multiple,
         onChange,
         options,
         setActiveIndex,
         setFilter,
         setOpen,
         type,
         value,
      ],
   );
   const { isMounted, styles: transitionStyles } = useTransitionStyles(
      context,
      {
         duration: isMobile ? 300 : 0,
         initial: { opacity: 0, transform: 'translateY(50px)' },
         open: { opacity: 1, transform: 'translateY(0)' },
      },
   );
   return (
      isMounted && (
         <FloatingPortal id={import.meta.env.VITE_FLOATING_UI_PORTAL_ID}>
            <FloatingOverlay
               className='hidden z-40 bg-[#00000066] [@media(max-width:576px)]:block'
               lockScroll={isMobile}
            />
            <FloatingFocusManager context={context} modal={false}>
               <div
                  {...getFloatingProps({
                     onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
                        if (e.key === 'Enter' && activeIndex !== null) {
                           onSelect(activeIndex);
                        }
                     },
                  })}
                  className='bg-(--dropdown-menu-bg-color)! border-box rounded-[14px] border border-(--select-border-color) outline-none! overflow-hidden pb-2 shadow-(--dropdown-menu-shadow) [@media(max-width:576px)]:min-w-[calc(100%-24px)]! [@media(max-width:576px)]:fixed! [@media(max-width:576px)]:left-2! [@media(max-width:576px)]:right-2! [@media(max-width:576px)]:top-12! [@media(max-width:576px)]:bottom-auto! [@media(max-width:576px)]:z-50 [@media(max-width:576px)]:w-auto! [@media(max-width:576px)]:max-w-none [@media(min-width:577px)]:transform-none! [@media(min-width:577px)]:opacity-100! [@media(min-width:577px)]:transition-none!'
                  ref={node => refs?.setFloating(node)}
                  tabIndex={-1}
                  style={{
                     ...floatingStyles,
                     ...transitionStyles,
                     height: maxHeight,
                     maxHeight: maxHeight,
                  }}
               >
                  <div className='pt-2 hidden [@media(max-width:576px)]:block'>
                     <div className='mx-auto h-1 w-16 rounded-full bg-[#d9d9d9]' />
                  </div>
                  {memoizedSearchable && (
                     <MenuHeader
                        getData={getData}
                        inputRef={inputRef}
                        search={search}
                        searchPlaceholder={searchPlaceholder}
                        setActiveIndex={setActiveIndex}
                        setFilter={setFilter}
                        type={type}
                     />
                  )}
                  <div className='pt-2' style={{ height: optionsListHeight }}>
                     <div className='h-full overflow-auto px-2'>
                        {isLoading ? (
                           <Loading />
                        ) : hasData ? (
                           <InfiniteScroller
                              className='relative w-full overflow-hidden rounded-[10px] outline-none'
                              hasMore={HasMore}
                              initialLoad={false}
                              loadMore={loadMore}
                              pageStart={1}
                              tabIndex={0}
                              threshold={150}
                              useWindow={false}
                           >
                              {options.map((option, index = 0) => (
                                 <Option
                                    CustomOption={CustomOption}
                                    activeIndex={activeIndex}
                                    dataCY={dataCY}
                                    getItemProps={getItemProps}
                                    index={index}
                                    key={`${option?.value}_$${option?.label}_${index}`}
                                    listRef={listRef}
                                    multiple={multiple}
                                    onSelect={onSelect}
                                    option={option}
                                    renderOptionType={renderOptionType}
                                    setActiveIndex={setActiveIndex}
                                    value={value}
                                 />
                              ))}
                              {hasMore && <LoadingMore key={options?.length} />}
                           </InfiniteScroller>
                        ) : (
                           <NoOptions
                              searchValue={search}
                              noOptionsMessage={noOptionsMessage}
                              CustomNoOptions={CustomNoOptions}
                           />
                        )}
                     </div>
                  </div>
               </div>
            </FloatingFocusManager>
         </FloatingPortal>
      )
   );
};
export default Menu;
