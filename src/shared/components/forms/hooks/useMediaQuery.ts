import { useEffect, useState } from 'react';
const useMediaQuery = () => {
   const [isMobile, setIsMobile] = useState(
      () =>
         typeof window !== 'undefined' &&
         window.matchMedia('(max-width: 576px)').matches,
   );
   useEffect(() => {
      const mediaQuery = window.matchMedia('(max-width: 576px)');
      const updateIsMobile = () => setIsMobile(mediaQuery.matches);
      mediaQuery.addEventListener('change', updateIsMobile);
      return () => mediaQuery.removeEventListener('change', updateIsMobile);
   }, []);
   return { isMobile };
};
export default useMediaQuery;
