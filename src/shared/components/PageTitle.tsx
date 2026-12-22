import { FC, memo, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
export interface PageTitleProps {
   title: string | number | null | undefined;
}
const PageTitle: FC<PageTitleProps> = memo(({ title }) => {
   const memoizedTitle = useMemo(() => {
      const isValid = ['string', 'number'].includes(typeof title);
      const newTitle = isValid ? title : '';
      const memoizedTitle = `React default app — ${newTitle}`;
      return memoizedTitle;
   }, [title]);
   return (
      <Helmet>
         <title>{memoizedTitle}</title>
      </Helmet>
   );
});
export default PageTitle;
