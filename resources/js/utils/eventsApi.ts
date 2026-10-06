const PRODUCTION_API = 'https://admin.visitcamsur.com/api';
const QA_API = 'https://qa.admin.visitcamsur.com/api';

function trimBase(value: string) {
    return value.replace(/\/$/, '');
}

/** Configured admin first, then the other known admin if that request fails. */
export function eventCollectionUrls(): string[] {
    const configured = trimBase(String(import.meta.env.VITE_EXTERNAL_API_BASE || ''));
    const bases: string[] = [];

    if (configured) bases.push(configured);
    for (const host of [PRODUCTION_API, QA_API]) {
        if (!bases.includes(host)) bases.push(host);
    }

    return bases.map((base) => `${base}/events`);
}

async function readPages(collectionUrl: string): Promise<any[]> {
    const list: any[] = [];
    let page = 1;
    let last = 1;

    do {
        const res = await fetch(`${collectionUrl}?page=${page}`, {
            headers: {
                Accept: 'application/json',
                'Cache-Control': 'no-cache',
            },
            cache: 'no-store',
        });
        if (!res.ok) throw new Error('Failed to fetch events');

        const payload = await res.json();
        const pageData = payload?.data ?? payload;
        const pageItems = Array.isArray(pageData?.data) ? pageData.data : Array.isArray(pageData) ? pageData : [];
        list.push(...pageItems);
        last = Number(pageData?.last_page || 1);
        page += 1;
    } while (page <= last);

    return list;
}

export async function fetchAllEvents(): Promise<{ items: any[]; source: string }> {
    const urls = eventCollectionUrls();
    let lastError: unknown = null;

    for (const source of urls) {
        try {
            return { items: await readPages(source), source };
        } catch (error) {
            lastError = error;
        }
    }

    throw lastError ?? new Error('Failed to fetch events');
}

export async function fetchEventById(id: string | number): Promise<any> {
    const urls = eventCollectionUrls();
    let lastError: unknown = null;

    for (const source of urls) {
        try {
            const res = await fetch(`${source}/${id}`, {
                headers: {
                    Accept: 'application/json',
                    'Cache-Control': 'no-cache',
                },
                cache: 'no-store',
            });
            if (!res.ok) throw new Error('Failed to load event');

            const payload = await res.json();
            const item = payload?.data ?? payload;
            if (!item?.id) throw new Error('Event not found');
            return item;
        } catch (error) {
            lastError = error;
        }
    }

    throw lastError ?? new Error('Failed to load event');
}
