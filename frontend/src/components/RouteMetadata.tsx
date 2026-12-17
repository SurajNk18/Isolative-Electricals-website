import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import routes from '../routes.json';

export function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '').toLowerCase() || '/';
    const key = Object.hasOwn(routes, path) ? path as keyof typeof routes : '/404';
    const [title, description] = routes[key];
    document.title = title + ' | Isolative Electricals';
    const canonical = new URL(key, location.origin).href;
    const values = {
      description, 'og:description': description, 'twitter:description': description,
      'og:title': document.title, 'twitter:title': document.title, 'og:url': canonical,
      robots: ['/admin', '/404'].includes(key) ? 'noindex, nofollow' : 'index, follow',
    };
    for (const [name, content] of Object.entries(values)) {
      document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute('content', content);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}
