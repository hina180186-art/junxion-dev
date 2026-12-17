import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export const DEFAULT_SEO_TITLE =
  'JUNXION Digital Studio | Custom Websites & Systems in Gujranwala';
export const DEFAULT_SEO_DESCRIPTION =
  'Custom websites, online stores, web apps, and WhatsApp automation built in Gujranwala for local businesses and international clients. Fixed quotes first.';

function buildCanonicalUrl(pathname: string): string {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const trimmedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${baseUrl}${trimmedPath}`;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title = DEFAULT_SEO_TITLE,
  description = DEFAULT_SEO_DESCRIPTION,
  canonicalPath,
  noIndex = false,
  jsonLd,
}: {
  title?: string;
  description?: string;
  canonicalPath?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}) {
  const { pathname } = useLocation();
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = buildCanonicalUrl(canonicalPath ?? pathname);
  const ogImageUrl = `${baseUrl}/images/og-image.png`;
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', 'JUNXION Digital Studio');
    upsertMetaTag('property', 'og:locale', 'en_US');
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:image:width', '1200');
    upsertMetaTag('property', 'og:image:height', '630');
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingRobots = document.querySelector('meta[name="robots"]');

    if (noIndex) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
      upsertMetaTag('name', 'robots', 'noindex');
    } else {
      if (existingRobots) {
        existingRobots.remove();
      }
      let canonicalLink = existingCanonical;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    let scriptEl = document.querySelector('script[data-route-jsonld="true"]');
    if (jsonLdString) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.setAttribute('data-route-jsonld', 'true');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = jsonLdString;
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      const stale = document.querySelector('script[data-route-jsonld="true"]');
      if (stale) {
        stale.remove();
      }
    };
  }, [title, description, canonicalUrl, ogImageUrl, noIndex, jsonLdString]);

  return null;
}
