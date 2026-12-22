import { FC, memo, ReactElement } from 'react';
import NoData from './NoData';
export interface NotFoundProps {
   backButton?: ReactElement;
   description?: string;
   title?: string;
}
const NotFound: FC<NotFoundProps> = memo(props => (
   <section className='main-card-box'>
      <NoData {...props} />
   </section>
));
export default NotFound;
