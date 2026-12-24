import { useEffect } from 'react';

export function useSEO({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    const siteName = 'Shree Shiv Shakti';
    document.title = title ? `${title} | ${siteName}` : `${siteName} – Transforming Your Home | Delhi NCR`;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)?.[1] || '');
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)?.[1] || '');
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
    }
    if (title) {
      setMeta('meta[property="og:title"]', 'content', `${title} | ${siteName}`);
    }

    const baseUrl = (import.meta.env.VITE_SITE_URL || 'https://shreeshivshaktiinteriors.com').replace(/\/$/, '');
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${baseUrl}${canonicalPath}`);
  }, [title, description, canonicalPath]);
}
