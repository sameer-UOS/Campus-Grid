import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      // Try immediate scroll
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // If navigating across pages, element might need a render tick to mount
      const timeoutId = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);

      return () => clearTimeout(timeoutId);
    }

    // Default: scroll to top of window on route change
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
