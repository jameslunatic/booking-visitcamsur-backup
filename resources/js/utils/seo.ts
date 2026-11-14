import { locale, t } from '@/utils/i18n';
import { route } from 'ziggy-js';

export type JsonLd = Record<string, unknown>;

const BRAND = 'VisitCamSur';
const MAX_TITLE = 60;
const SUFFIX = ` | ${BRAND}`;

/** Keep `{specific} | VisitCamSur` within a search-result length. */
export function pageTitle(specific: string): string {
    let clean = specific.replace(/\s+/g, ' ').trim();
    if (!clean) return t('meta.home.title');

    if (clean.startsWith(`${BRAND} |`) || clean.startsWith(`${BRAND}|`)) {
        return clean.length <= MAX_TITLE ? clean : `${clean.slice(0, MAX_TITLE - 1).trimEnd()}…`;
    }

    clean = clean.replace(/\s*[|—–-]\s*Visit\s*Cam\s*Sur\s*$/i, '').replace(/\s*[|—–-]\s*VisitCamSur\s*$/i, '').trim();

    if (`${clean}${SUFFIX}`.length <= MAX_TITLE) return `${clean}${SUFFIX}`;

    const room = MAX_TITLE - SUFFIX.length - 1;
    return `${clean.slice(0, Math.max(8, room)).trimEnd()}…${SUFFIX}`;
}

function asText(value: unknown, depth = 0): string {
    if (typeof value === 'string' || typeof value === 'number') return String(value).trim();
    if (depth > 1 || !value || typeof value !== 'object') return '';
    const record = value as Record<string, unknown>;
    for (const key of ['name', 'title', 'label', 'address']) {
        const text = asText(record[key], depth + 1);
        if (text) return text;
    }
    return '';
}

export function plainText(value: unknown, max = 160): string {
    if (value == null) return '';
    const text = String(value)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (!text) return '';
    if (text.length <= max) return text;
    return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function namedUrl(name: string, params: Record<string, string | number> = {}): string {
    try {
        return route(name, { locale: locale.value, ...params });
    } catch {
        return '';
    }
}

export function siteOrigin(): string {
    const home = namedUrl('home');
    try {
        return new URL(home).origin;
    } catch {
        return '';
    }
}

function apiOrigin(): string {
    const base = String(import.meta.env.VITE_EXTERNAL_API_BASE || '');
    try {
        return new URL(base).origin;
    } catch {
        return '';
    }
}

export function absoluteAsset(url?: string | null): string | undefined {
    if (!url) return undefined;
    const value = String(url).trim();
    if (!value) return undefined;
    if (/^https?:\/\//i.test(value)) return value;
    if (value.startsWith('//')) return `https:${value}`;

    const site = siteOrigin();
    if ((value.startsWith('/images/') || value.startsWith('/img/')) && site) return site + value;

    const api = apiOrigin();
    if (value.startsWith('/') && api) return api + value;
    if (value.startsWith('/') && site) return site + value;
    return value;
}

export function mediaFrom(item: any): string | undefined {
    return absoluteAsset(
        item?.featured_image?.full_url ||
            item?.featured_image?.url ||
            item?.first_image_url ||
            item?.image ||
            item?.images?.[0]?.full_url ||
            item?.images?.[0]?.url,
    );
}

export function jsonLdScript(data: JsonLd | JsonLd[] | null | undefined): string {
    if (data && !Array.isArray(data) && Array.isArray(data['@graph'])) {
        const graphNodes = (data['@graph'] as JsonLd[]).filter((node) => node && node['@type']);
        if (!graphNodes.length) return '';
        return JSON.stringify({ ...data, '@graph': graphNodes }).replace(/</g, '\\u003c');
    }

    const nodes = (Array.isArray(data) ? data : [data]).filter((node): node is JsonLd => Boolean(node && node['@type']));
    if (!nodes.length) return '';

    const payload =
        nodes.length === 1
            ? nodes[0]
            : {
                  '@context': 'https://schema.org',
                  '@graph': nodes.map((node) => {
                      const rest = { ...node };
                      delete rest['@context'];
                      return rest;
                  }),
              };

    return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function graph(nodes: Array<JsonLd | null | undefined>): JsonLd | null {
    const present = nodes.filter((node): node is JsonLd => Boolean(node && node['@type']));
    if (!present.length) return null;
    if (present.length === 1) return present[0];
    return {
        '@context': 'https://schema.org',
        '@graph': present.map((node) => {
            const rest = { ...node };
            delete rest['@context'];
            return rest;
        }),
    };
}

export type ListEntry = { name: string; url: string; image?: string };

export function itemList(url: string, items: ListEntry[]): JsonLd | null {
    const elements = items
        .filter((item) => item.name && item.url)
        .map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            url: item.url,
            ...(item.image ? { image: item.image } : {}),
        }));

    if (!elements.length || !url) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        url,
        numberOfItems: elements.length,
        itemListElement: elements,
    };
}

export function listEntries(items: any[], urlFor: (item: any) => string): ListEntry[] {
    return (items || [])
        .map((item) => ({
            name: String(item?.title || item?.name || '').trim(),
            url: urlFor(item),
            image: mediaFrom(item),
        }))
        .filter((item) => item.name && item.url);
}

export function productSchema(input: {
    name?: string;
    description?: string;
    image?: string;
    url: string;
    price?: string | number | null;
    location?: string;
    rating?: string | number | null;
    reviewCount?: string | number | null;
}): JsonLd | null {
    const name = String(input.name || '').trim();
    if (!name || !input.url) return null;

    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        url: input.url,
        brand: { '@type': 'Brand', name: BRAND },
    };

    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;
    const area = asText(input.location);
    if (area) data.areaServed = { '@type': 'Place', name: area };

    const price = typeof input.price === 'number' || typeof input.price === 'string' ? String(input.price).trim() : '';
    if (price) {
        data.offers = {
            '@type': 'Offer',
            priceCurrency: 'PHP',
            price,
            availability: 'https://schema.org/InStock',
            url: input.url,
        };
    }

    if (input.rating && input.reviewCount) {
        data.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: String(input.rating),
            reviewCount: String(input.reviewCount),
        };
    }

    return data;
}

export function lodgingSchema(input: {
    name?: string;
    description?: string;
    image?: string;
    url: string;
    location?: string;
    price?: string | number | null;
    rating?: string | number | null;
    reviewCount?: string | number | null;
}): JsonLd | null {
    const name = String(input.name || '').trim();
    if (!name || !input.url) return null;

    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LodgingBusiness',
        name,
        url: input.url,
        address: {
            '@type': 'PostalAddress',
            addressRegion: asText(input.location) || 'CamSur',
            addressCountry: 'PH',
        },
    };

    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;
    const price = typeof input.price === 'number' || typeof input.price === 'string' ? String(input.price).trim() : '';
    if (price) {
        data.priceRange = `PHP ${price}`;
    }
    if (input.rating && input.reviewCount) {
        data.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: String(input.rating),
            reviewCount: String(input.reviewCount),
        };
    }

    return data;
}

export function eventSchema(event: any, url: string): JsonLd | null {
    const name = String(event?.title || event?.name || '').trim();
    if (!name || !url) return null;

    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name,
        url,
    };

    const description = plainText(event.short_description || event.description, 5000);
    if (description) data.description = description;

    const image = mediaFrom(event);
    if (image) data.image = image;

    const start = event.start_date || event.starts_at || event.date;
    if (start) data.startDate = start;
    const end = event.end_date || event.ends_at;
    if (end) data.endDate = end;

    const place = asText(event.venue || event.address);
    if (place) {
        data.location = {
            '@type': 'Place',
            name: place,
            address: {
                '@type': 'PostalAddress',
                addressRegion: 'CamSur',
                addressCountry: 'PH',
            },
        };
    }

    if (event.is_free) {
        data.offers = { '@type': 'Offer', price: '0', priceCurrency: 'PHP', url };
    } else if (event.price != null && event.price !== '') {
        data.offers = { '@type': 'Offer', price: String(event.price), priceCurrency: 'PHP', url };
    }

    return data;
}

export function faqPage(items: Array<{ question?: string; answer?: string }>): JsonLd | null {
    const mainEntity = items
        .map((item) => ({
            question: String(item.question || '').trim(),
            answer: plainText(item.answer, 8000),
        }))
        .filter((item) => item.question && item.answer)
        .map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
            },
        }));

    if (!mainEntity.length) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity,
    };
}

export function menuItem(input: { name?: string; description?: string; image?: string; url: string; price?: string | number | null }): JsonLd | null {
    const name = String(input.name || '').trim();
    if (!name || !input.url) return null;

    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'MenuItem',
        name,
        url: input.url,
    };

    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;

    const raw = input.price;
    const price =
        typeof raw === 'number'
            ? Number.isFinite(raw)
                ? String(raw)
                : ''
            : typeof raw === 'string' && raw.trim() !== '' && Number.isFinite(Number(raw))
              ? raw.trim()
              : '';
    if (price) {
        data.offers = {
            '@type': 'Offer',
            priceCurrency: 'PHP',
            price,
            url: input.url,
        };
    }

    return data;
}

export function webPage(name: string, description: string, url: string): JsonLd | null {
    if (!name || !url) return null;
    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name,
        url,
    };
    const text = plainText(description, 5000);
    if (text) data.description = text;
    return data;
}

export function touristAttraction(input: { name?: string; description?: string; image?: string; url: string; location?: string }): JsonLd | null {
    const name = String(input.name || '').trim();
    if (!name || !input.url) return null;
    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name,
        url: input.url,
        address: {
            '@type': 'PostalAddress',
            addressRegion: asText(input.location) || 'CamSur',
            addressCountry: 'PH',
        },
    };
    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;
    return data;
}

export function touristDestination(input: { name?: string; description?: string; image?: string; url: string; location?: string }): JsonLd | null {
    const name = String(input.name || '').trim();
    if (!name || !input.url) return null;
    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TouristDestination',
        name,
        url: input.url,
    };
    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;
    const location = asText(input.location);
    if (location) {
        data.address = {
            '@type': 'PostalAddress',
            addressLocality: location,
            addressRegion: 'CamSur',
            addressCountry: 'PH',
        };
    }
    return data;
}

export function articleSchema(input: {
    headline?: string;
    description?: string;
    image?: string;
    url: string;
    datePublished?: string;
    dateModified?: string;
    author?: string;
}): JsonLd | null {
    const headline = String(input.headline || '').trim();
    if (!headline || !input.url) return null;
    const logo = absoluteAsset('/images/logo_blue.png');
    const data: JsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        url: input.url,
        mainEntityOfPage: input.url,
        publisher: {
            '@type': 'Organization',
            name: BRAND,
            ...(logo ? { logo: { '@type': 'ImageObject', url: logo } } : {}),
        },
    };
    const description = plainText(input.description, 5000);
    if (description) data.description = description;
    if (input.image) data.image = input.image;
    if (typeof input.datePublished === 'string' && input.datePublished) data.datePublished = input.datePublished;
    if (typeof input.dateModified === 'string' && input.dateModified) data.dateModified = input.dateModified;
    const author = typeof input.author === 'string' ? input.author.trim() : '';
    if (author) data.author = { '@type': 'Person', name: author };
    return data;
}

export function homeGraph(url: string, faqs: Array<{ question?: string; answer?: string }>): JsonLd | null {
    return graph([
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: BRAND,
            url,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: 'Camarines Sur',
            url,
            description: plainText(t('meta.home.description'), 5000),
            address: {
                '@type': 'PostalAddress',
                addressRegion: 'Camarines Sur',
                addressCountry: 'PH',
            },
        },
        faqPage(faqs),
    ]);
}

// From james/frontend: used by the per-page <Head> blocks
const BRAND_SUFFIX = ' | VisitCamSur';

export function limitSeoTitle(value: string, maxLength = 60): string {
    const title = value.replace(/\s+/g, ' ').trim();
    if (title.length <= maxLength) return title;

    const suffix = title.includes('VisitCamSur') ? BRAND_SUFFIX : '';
    const available = maxLength - suffix.length - 3;
    return `${title.slice(0, available).trimEnd()}...${suffix}`;
}
