export interface PaginationChange {
   page: number;
   page_size: number;
}
export interface PaginationProps {
   disabled?: boolean;
   onChange: (pagination: PaginationChange) => void;
   page?: number;
   page_size?: number;
   perViewCount?: number;
   totalItemsCount?: number;
}
export interface PageSizeProps extends Pick<
   PaginationProps,
   'disabled' | 'onChange' | 'page' | 'page_size' | 'totalItemsCount'
> {}
