import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

function buildCanonicalUrl(pathname: string): string {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const trimmedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${baseUrl}${trimmedPath}`;
}

export function SeoHead({
  title,
  description,
  canonicalPath,
}: {
  title: string;
  description: string;
  canonicalPath?: string;
}) {
  const { pathname } = useLocation();
  const canonicalUrl = buildCanonicalUrl(canonicalPath ?? pathname);

  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalUrl]);

  return null;
}
