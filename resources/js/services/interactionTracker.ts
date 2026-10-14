type InteractionEvent =
    | 'clicked_book_now'
    | 'clicked_where_to_go'
    | 'clicked_how_to_get_here'
    | 'clicked_contact_us'
    | 'clicked_login'
    | 'clicked_register'
    | 'clicked_home'
    | 'clicked_back'
    | 'clicked_breadcrumb'
    | 'clicked_view_more'
    | 'clicked_view_all'
    | 'clicked_carousel'
    | 'clicked_pili_grove'
    | 'clicked_cwc'
    | 'clicked_pickleball'
    | 'clicked_villa_del_rey'
    | 'clicked_gota_village'
    | 'clicked_caramoan'
    | 'clicked_tigaon'
    | 'clicked_libmanan'
    | 'clicked_pasacao'
    | 'clicked_siruma'
    | 'clicked_lagonoy'
    | 'browsed_accommodation'
    | 'browsed_tours'
    | 'browsed_experiences'
    | 'browsed_events'
    | 'browsed_destinations'
    | 'browsed_activities'
    | 'viewed_accommodation'
    | 'viewed_tour'
    | 'viewed_event'
    | 'viewed_destination'
    | 'clicked_accommodation'
    | 'clicked_tour'
    | 'clicked_experience'
    | 'clicked_event'
    | 'clicked_destination'
    | 'clicked_activity'
    | 'clicked_view_details'
    | 'clicked_gallery'
    | 'used_search'
    | 'clicked_search_result'
    | 'applied_filter'
    | 'clicked_maps'
    | 'clicked_facebook'
    | 'clicked_instagram'
    | 'clicked_tiktok'
    | 'clicked_phone'
    | 'clicked_email'
    | 'clicked_book_package'
    | 'clicked_check_availability'
    | 'started_booking'
    | 'selected_date'
    | 'selected_pax'
    | 'entered_guest_info'
    | 'started_payment'
    | 'completed_booking'
    | 'abandoned_booking';

type InteractionOptions = {
    element?: string;
    elementId?: string;
    metadata?: Record<string, unknown>;
    page?: string;
    screen?: string;
    subjectType?: string;
    subjectId?: string | number;
    subjectLabel?: string;
    municipalityId?: number;
};

type QueuedEvent = {
    event_key: InteractionEvent;
    occurred_at: string;
    screen: string;
    url: string;
    referrer: string;
    context?: Record<string, unknown>;
    subject_type?: string;
    subject_id?: string | number;
    subject_label?: string;
    municipality_id?: number;
};

const allowedEvents = new Set<InteractionEvent>([
    'clicked_book_now',
    'clicked_where_to_go',
    'clicked_how_to_get_here',
    'clicked_contact_us',
    'clicked_login',
    'clicked_register',
    'clicked_home',
    'clicked_back',
    'clicked_breadcrumb',
    'clicked_view_more',
    'clicked_view_all',
    'clicked_carousel',
    'clicked_pili_grove',
    'clicked_cwc',
    'clicked_pickleball',
    'clicked_villa_del_rey',
    'clicked_gota_village',
    'clicked_caramoan',
    'clicked_tigaon',
    'clicked_libmanan',
    'clicked_pasacao',
    'clicked_siruma',
    'clicked_lagonoy',
    'browsed_accommodation',
    'browsed_tours',
    'browsed_experiences',
    'browsed_events',
    'browsed_destinations',
    'browsed_activities',
    'viewed_accommodation',
    'viewed_tour',
    'viewed_event',
    'viewed_destination',
    'clicked_accommodation',
    'clicked_tour',
    'clicked_experience',
    'clicked_event',
    'clicked_destination',
    'clicked_activity',
    'clicked_view_details',
    'clicked_gallery',
    'used_search',
    'clicked_search_result',
    'applied_filter',
    'clicked_maps',
    'clicked_facebook',
    'clicked_instagram',
    'clicked_tiktok',
    'clicked_phone',
    'clicked_email',
    'clicked_book_package',
    'clicked_check_availability',
    'started_booking',
    'selected_date',
    'selected_pax',
    'entered_guest_info',
    'started_payment',
    'completed_booking',
    'abandoned_booking',
]);

const batchSize = 10;
const maxBatchSize = 50;
const maxQueueSize = 250;
const flushIntervalMs = 30_000;
const queueStorageKey = 'interaction_tracking_queue';
const sessionStorageKey = 'interaction_tracking_session_id';
const anonymousStorageKey = 'interaction_tracking_anonymous_id';
const maxRetryDelayMs = 5 * 60_000;
const maxSearchAttributionAgeMs = 30_000;

let queue: QueuedEvent[] = [];
let sessionId = '';
let anonymousId = '';
let initialized = false;
let flushInProgress = false;
let missingApiWarningShown = false;
let currentPage = '';
let currentScreen = '';
let failedFlushAttempts = 0;
let nextFlushAt = 0;
let pendingSearch: { page: string; expiresAt: number } | null = null;
let guestInfoStartedPage = '';

function readStorage(storage: Storage, key: string): string | null {
    try {
        return storage.getItem(key);
    } catch (error) {
        console.warn('Interaction tracking could not read browser storage.', error);
        return null;
    }
}

function writeStorage(storage: Storage, key: string, value: string): void {
    try {
        storage.setItem(key, value);
    } catch (error) {
        console.warn('Interaction tracking could not write browser storage.', error);
    }
}

function createId(prefix: 'web' | 'anon'): string {
    const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
    return `${prefix}_${random}`.slice(0, 64);
}

function getOrCreateId(storage: Storage, key: string, prefix: 'web' | 'anon'): string {
    const existing = readStorage(storage, key);
    if (existing) {
        return existing;
    }

    const id = createId(prefix);
    writeStorage(storage, key, id);
    return id;
}

function getApiUrl(): string | null {
    const apiBase = import.meta.env.VITE_EXTERNAL_API_BASE?.trim().replace(/\/+$/, '');
    if (!apiBase) {
        return null;
    }
    return apiBase.endsWith('/interactions') ? apiBase : `${apiBase}/interactions`;
}

function getScreen(): string {
    const segment = window.location.pathname.split('/').filter(Boolean).pop();
    return segment ? segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (character) => character.toUpperCase()) : 'Home';
}

function getSafeUrl(value: string): string {
    try {
        const url = new URL(value, window.location.origin);
        return `${url.origin}${url.pathname}`;
    } catch {
        return '';
    }
}

function persistQueue(): void {
    writeStorage(window.sessionStorage, queueStorageKey, JSON.stringify(queue));
}

function readQueue(): QueuedEvent[] {
    const savedQueue = readStorage(window.sessionStorage, queueStorageKey);
    if (!savedQueue) {
        return [];
    }

    try {
        const parsed: unknown = JSON.parse(savedQueue);
        if (Array.isArray(parsed)) {
            return parsed
                .flatMap((candidate): QueuedEvent[] => {
                    if (!candidate || typeof candidate !== 'object' || !('event_key' in candidate)) return [];
                    const item = candidate as Record<string, unknown>;
                    if (typeof item.event_key !== 'string' || !allowedEvents.has(item.event_key as InteractionEvent)) return [];
                    const context =
                        item.context && typeof item.context === 'object' && !Array.isArray(item.context)
                            ? (item.context as Record<string, unknown>)
                            : undefined;
                    return [
                        {
                            event_key: item.event_key as InteractionEvent,
                            occurred_at: typeof item.occurred_at === 'string' ? item.occurred_at : new Date().toISOString(),
                            screen: typeof item.screen === 'string' ? item.screen : 'Unknown',
                            url: typeof item.url === 'string' ? getSafeUrl(item.url) : getSafeUrl(window.location.href),
                            referrer: typeof item.referrer === 'string' ? getSafeUrl(item.referrer) : '',
                            ...(context ? { context } : {}),
                            ...(typeof item.subject_type === 'string' ? { subject_type: item.subject_type } : {}),
                            ...(typeof item.subject_id === 'string' || typeof item.subject_id === 'number' ? { subject_id: item.subject_id } : {}),
                            ...(typeof item.subject_label === 'string' ? { subject_label: item.subject_label } : {}),
                            ...(typeof item.municipality_id === 'number' ? { municipality_id: item.municipality_id } : {}),
                        },
                    ];
                })
                .slice(-maxQueueSize);
        }
    } catch (error) {
        console.warn('Interaction tracking found an unreadable saved queue.', error);
    }

    return [];
}

function track(event: InteractionEvent, options: InteractionOptions = {}): void {
    if (!allowedEvents.has(event)) {
        return;
    }

    const screen = options.screen ?? getScreen();
    const url = getSafeUrl(window.location.href);
    const metadata = {
        ...(options.page ? { page: options.page } : { page: window.location.pathname }),
        ...(options.element ? { element: options.element.slice(0, 200) } : {}),
        ...(options.elementId ? { element_id: options.elementId.slice(0, 100) } : {}),
        ...(options.metadata ?? {}),
    };
    const item: QueuedEvent = {
        event_key: event,
        occurred_at: new Date().toISOString(),
        screen,
        url,
        referrer: document.referrer ? getSafeUrl(document.referrer) : '',
        ...(Object.keys(metadata).length ? { context: metadata } : {}),
        ...(options.subjectType ? { subject_type: options.subjectType } : {}),
        ...(options.subjectId !== undefined ? { subject_id: options.subjectId } : {}),
        ...(options.subjectLabel ? { subject_label: options.subjectLabel } : {}),
        ...(options.municipalityId !== undefined ? { municipality_id: options.municipalityId } : {}),
    };

    if (queue.length >= maxQueueSize) {
        queue.shift();
        console.warn('Interaction tracking queue is full; the oldest event was discarded.');
    }
    queue.push(item);
    persistQueue();

    if (queue.length >= batchSize) {
        void flush();
    }
}

function removeQueuedEvents(events: QueuedEvent[]): void {
    const completed = new Set(events);
    queue = queue.filter((item) => !completed.has(item));
    persistQueue();
}

function retryAfterMs(response: Response): number | undefined {
    const retryAfter = response.headers.get('Retry-After');
    if (!retryAfter) return undefined;
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
    const retryAt = Date.parse(retryAfter);
    return Number.isNaN(retryAt) ? undefined : Math.max(0, retryAt - Date.now());
}

async function flush(keepalive = false): Promise<void> {
    if (flushInProgress || queue.length === 0 || Date.now() < nextFlushAt) {
        return;
    }

    const endpoint = getApiUrl();
    if (!endpoint) {
        if (!missingApiWarningShown) {
            console.warn('Interaction tracking is disabled because VITE_EXTERNAL_API_BASE is not configured.');
            missingApiWarningShown = true;
        }
        return;
    }

    flushInProgress = true;
    const batch = queue.slice(0, maxBatchSize);
    const token = readStorage(window.localStorage, 'token');
    let serverRetryDelay = 0;

    try {
        console.log(`[Interaction tracking] POST ${endpoint}`, {
            eventCount: batch.length,
            eventKeys: batch.map((event) => event.event_key),
        });
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({
                session_id: sessionId,
                anonymous_id: anonymousId,
                platform: 'web',
                events: batch,
            }),
            keepalive,
        });

        if (!response.ok) {
            const responseBody = await response.text();
            const error = new Error(`Interaction API responded with HTTP ${response.status}.`);
            if (response.status === 422) {
                let rejectedIndexes: number[] = [];
                try {
                    const body: unknown = JSON.parse(responseBody);
                    if (body && typeof body === 'object' && 'errors' in body) {
                        const errors = (body as { errors?: unknown }).errors;
                        if (errors && typeof errors === 'object') {
                            rejectedIndexes = Object.keys(errors)
                                .map((key) => /^events\.(\d+)\.event_key$/.exec(key))
                                .filter((match): match is RegExpExecArray => match !== null)
                                .map((match) => Number(match[1]))
                                .filter((index) => index >= 0 && index < batch.length);
                        }
                    }
                } catch {
                    // Keep the original API response available in the explicit error log below.
                }

                console.error('[Interaction tracking] API rejected the event batch; invalid events are being discarded.', {
                    status: response.status,
                    response: responseBody,
                    eventKeys: batch.map((event) => event.event_key),
                });
                if (rejectedIndexes.length > 0) {
                    removeQueuedEvents(rejectedIndexes.map((index) => batch[index]));
                } else {
                    removeQueuedEvents(batch);
                }
                failedFlushAttempts = 0;
                nextFlushAt = 0;
                return;
            }

            if (response.status >= 400 && response.status < 500 && response.status !== 408 && response.status !== 429) {
                console.error('[Interaction tracking] API rejected the event batch; it will not be retried.', {
                    status: response.status,
                    response: responseBody,
                    eventKeys: batch.map((event) => event.event_key),
                });
                removeQueuedEvents(batch);
                failedFlushAttempts = 0;
                nextFlushAt = 0;
                return;
            }

            serverRetryDelay = retryAfterMs(response) ?? 0;
            throw error;
        }

        removeQueuedEvents(batch);
        failedFlushAttempts = 0;
        nextFlushAt = 0;
    } catch (error) {
        failedFlushAttempts += 1;
        const exponentialDelay = Math.min(1000 * 2 ** Math.min(failedFlushAttempts, 9), maxRetryDelayMs);
        nextFlushAt = Date.now() + Math.max(exponentialDelay, serverRetryDelay);
        console.warn(`Interaction tracking request failed; retrying in ${Math.ceil((nextFlushAt - Date.now()) / 1000)} seconds.`, error);
    } finally {
        flushInProgress = false;
        if (queue.length > 0 && queue.length >= batchSize && Date.now() >= nextFlushAt) {
            void flush();
        }
    }
}

function getElementLabel(element: Element): string {
    const label =
        element.getAttribute('aria-label') ??
        element.getAttribute('title') ??
        element.getAttribute('alt') ??
        (element instanceof HTMLInputElement && ['button', 'submit', 'reset'].includes(element.type)
            ? element.value
            : element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement
              ? ''
              : element.textContent);
    return (label ?? '').replace(/\s+/g, ' ').trim().slice(0, 200);
}

function readElementMetadata(element: Element): Record<string, unknown> | undefined {
    const rawMetadata = element.getAttribute('data-interaction-metadata');
    if (!rawMetadata) {
        return undefined;
    }

    try {
        const parsed: unknown = JSON.parse(rawMetadata);
        return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : undefined;
    } catch (error) {
        console.warn('Interaction tracking ignored invalid data-interaction-metadata JSON.', error);
        return undefined;
    }
}

function getExplicitEvent(element: Element): InteractionEvent | undefined {
    const value = element.getAttribute('data-interaction-event');
    return value && allowedEvents.has(value as InteractionEvent) ? (value as InteractionEvent) : undefined;
}

function getContentInteraction(element: Element): { event: InteractionEvent; options: InteractionOptions } | undefined {
    if (!(element instanceof HTMLAnchorElement)) return undefined;

    let destination: URL;
    try {
        destination = new URL(element.href, window.location.origin);
    } catch {
        return undefined;
    }
    if (destination.origin !== window.location.origin) return undefined;

    const path = destination.pathname;
    const contentPatterns: Array<{
        pattern: RegExp;
        event: InteractionEvent;
        subjectType: string;
        idGroup?: number;
    }> = [
        { pattern: /\/packages\/(\d+)(?:\/|$)/, event: 'clicked_tour', subjectType: 'tour_package' },
        { pattern: /\/accommodations\/(\d+)(?:\/|$)/, event: 'clicked_accommodation', subjectType: 'accommodation_package' },
        { pattern: /\/experiences\/(\d+)(?:\/|$)/, event: 'clicked_experience', subjectType: 'experience' },
        { pattern: /\/events\/(\d+)(?:\/|$)/, event: 'clicked_event', subjectType: 'event' },
        { pattern: /\/destinations\/(\d+)(?:\/|$)/, event: 'clicked_destination', subjectType: 'destination' },
    ];

    for (const content of contentPatterns) {
        const match = content.pattern.exec(path);
        if (match) {
            const label = getElementLabel(element);
            return {
                event: content.event,
                options: {
                    subjectType: content.subjectType,
                    subjectId: match[content.idGroup ?? 1],
                    ...(label ? { subjectLabel: label } : {}),
                },
            };
        }
    }
    return undefined;
}

function getInferredAction(element: Element): InteractionEvent | undefined {
    const label = `${getElementLabel(element)} ${element.id} ${element.getAttribute('name') ?? ''}`.toLowerCase();
    const href = element instanceof HTMLAnchorElement ? element.href.toLowerCase() : '';
    const explicitEvent = element.getAttribute('data-interaction-event');
    if (explicitEvent && allowedEvents.has(explicitEvent as InteractionEvent)) return explicitEvent as InteractionEvent;
    if (/filter|apply filters?/.test(label)) return 'applied_filter';
    if (/check availability|availability/.test(label)) return 'clicked_check_availability';
    if (/book package/.test(label)) return 'clicked_book_package';
    if (/book now|reserve now/.test(label)) return 'clicked_book_now';
    if (/\bbook\b|\breserve\b/.test(label)) return 'started_booking';
    if (/\b(pay|payment|checkout)\b/.test(label)) return 'started_payment';
    if (/\b(log ?in|sign ?in)\b/.test(label)) return 'clicked_login';
    if (/\b(register|sign ?up|create account)\b/.test(label)) return 'clicked_register';
    if (/where to go/.test(label)) return 'clicked_where_to_go';
    if (/how to get here|directions/.test(label)) return 'clicked_how_to_get_here';
    if (/contact us/.test(label)) return 'clicked_contact_us';
    if (/view all|see all/.test(label)) return 'clicked_view_all';
    if (/view more|see more|load more/.test(label)) return 'clicked_view_more';
    if (/view details|more details|details/.test(label)) return 'clicked_view_details';
    if (/breadcrumb/.test(element.className.toString()) || element.closest('[aria-label="breadcrumb"]')) return 'clicked_breadcrumb';
    if (/carousel|slide/.test(element.className.toString())) return 'clicked_carousel';
    if (/\bback\b/.test(label)) return 'clicked_back';
    if (href === `${window.location.origin.toLowerCase()}/` || /\bhome\b/.test(label)) return 'clicked_home';
    if (/facebook/.test(label + href)) return 'clicked_facebook';
    if (/instagram/.test(label + href)) return 'clicked_instagram';
    if (/tiktok/.test(label + href)) return 'clicked_tiktok';
    if (/maps|google\.[^/]+\/maps/.test(label + href)) return 'clicked_maps';
    if (href.startsWith('tel:')) return 'clicked_phone';
    if (href.startsWith('mailto:')) return 'clicked_email';
    if (/pili grove/.test(label)) return 'clicked_pili_grove';
    if (/\bcwc\b|camarines water complex/.test(label)) return 'clicked_cwc';
    if (/pickleball/.test(label)) return 'clicked_pickleball';
    if (/villa del rey/.test(label)) return 'clicked_villa_del_rey';
    if (/gota village|gota/.test(label)) return 'clicked_gota_village';
    if (/caramoan/.test(label)) return 'clicked_caramoan';
    if (/tigaon/.test(label)) return 'clicked_tigaon';
    if (/libmanan/.test(label)) return 'clicked_libmanan';
    if (/pasacao/.test(label)) return 'clicked_pasacao';
    if (/siruma/.test(label)) return 'clicked_siruma';
    if (/lagonoy/.test(label)) return 'clicked_lagonoy';
    return element instanceof HTMLAnchorElement ? getContentInteraction(element)?.event : undefined;
}

function getFormEvent(form: HTMLFormElement, submitter?: Element): InteractionEvent | undefined {
    const identifier = `${form.id} ${form.getAttribute('name') ?? ''} ${window.location.pathname}`.toLowerCase();
    const submitLabel = submitter ? getElementLabel(submitter).toLowerCase() : '';
    if (form.matches('[role="search"]') || form.querySelector('input[type="search"], input[name="search"], input[name="query"]')) {
        const searchInput = form.querySelector<HTMLInputElement>('input[type="search"], input[name="search"], input[name="query"]');
        return searchInput?.value.trim() ? 'used_search' : undefined;
    }
    if (/contact|inquir|enquir/.test(identifier) || /send (message|inquiry|enquiry)|submit contact/.test(submitLabel)) {
        return 'clicked_contact_us';
    }
    if (/payment|checkout/.test(identifier) || /\b(pay|payment|checkout)\b/.test(submitLabel)) return 'started_payment';
    return undefined;
}

function getPageEvent(path: string, component: string): InteractionEvent | undefined {
    const value = `${path} ${component}`.toLowerCase().replace(/[-_]/g, ' ');
    if (/booking page|\/booking\/|\/packages\/[^/]+\/book/.test(value)) return 'started_booking';
    if (/accomm?odation|hotel|villa/.test(value)) {
        return /details|\/\d+/.test(value) ? 'viewed_accommodation' : 'browsed_accommodation';
    }
    if (/tour|package/.test(value)) {
        return /details|\/\d+/.test(value) ? 'viewed_tour' : 'browsed_tours';
    }
    if (/event/.test(value)) return /details|\/\d+/.test(value) ? 'viewed_event' : 'browsed_events';
    if (/destination/.test(value)) return /details|\/\d+/.test(value) ? 'viewed_destination' : 'browsed_destinations';
    if (/experience/.test(value)) return 'browsed_experiences';
    if (/activity/.test(value)) return 'browsed_activities';
    return undefined;
}

function getFormMetadata(form: HTMLFormElement): Record<string, unknown> {
    return {
        ...(form.id ? { form_id: form.id } : {}),
        ...(form.getAttribute('name') ? { form_name: form.getAttribute('name') } : {}),
    };
}

function captureClick(event: MouseEvent): void {
    const target = event.target;
    if (!(target instanceof Element)) {
        return;
    }

    const button = target.closest('button, input[type="button"], input[type="submit"], input[type="reset"], [role="button"]');
    const link = target.closest('a[href], [role="link"]');
    const tab = target.closest('[role="tab"]');
    const image = target.closest('img, [data-gallery], [data-image-view]');
    const interactive = button ?? link ?? tab ?? image;

    if (!interactive || (interactive instanceof HTMLButtonElement && interactive.disabled)) {
        return;
    }

    const options: InteractionOptions = {
        element: getElementLabel(interactive) || interactive.id || interactive.tagName.toLowerCase(),
        elementId: interactive.getAttribute('data-interaction-id') ?? interactive.id ?? undefined,
        metadata: readElementMetadata(interactive),
    };

    const hasPendingSearch = pendingSearch !== null && pendingSearch.page === window.location.pathname && pendingSearch.expiresAt >= Date.now();
    if (pendingSearch && !hasPendingSearch) pendingSearch = null;

    if (button) {
        const semanticEvent = getExplicitEvent(button) ?? getInferredAction(button);
        if (semanticEvent) {
            track(semanticEvent, options);
        }
        if (/\b(previous|next)\b/i.test(options.element ?? '') && button.closest('[data-carousel], .swiper, [role="region"]')) {
            track('clicked_carousel', options);
        }
    } else if (link) {
        const contentInteraction = getContentInteraction(link);
        if (contentInteraction) {
            if (hasPendingSearch) {
                track('clicked_search_result', { ...options, ...contentInteraction.options });
            }
            track(contentInteraction.event, { ...options, ...contentInteraction.options });
        } else {
            const eventKey = getInferredAction(link);
            if (eventKey) track(eventKey, options);
        }
    }

    pendingSearch = null;
    if (image) {
        track('clicked_gallery', options);
    }
}

function captureFocus(event: FocusEvent): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
    }

    const isGuestField =
        target instanceof HTMLTextAreaElement || (target instanceof HTMLInputElement && ['text', 'email', 'tel'].includes(target.type));
    const isBookingScreen = /booking/i.test(currentScreen) || /\/booking\/|\/book\/?$/.test(window.location.pathname);
    const fieldHint =
        `${target.name} ${target.id} ${target.getAttribute('placeholder') ?? ''} ${target.getAttribute('aria-label') ?? ''}`.toLowerCase();
    if (
        isGuestField &&
        !/search|country|filter|coupon|promo/.test(fieldHint) &&
        isBookingScreen &&
        guestInfoStartedPage !== window.location.pathname
    ) {
        guestInfoStartedPage = window.location.pathname;
        track('entered_guest_info', {
            element: target.name || target.id || 'guest information field',
            elementId: target.id || undefined,
        });
    }
}

function captureChange(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
        return;
    }

    const fieldName = `${target.name} ${target.id} ${target.getAttribute('aria-label') ?? ''}`.toLowerCase();
    const options: InteractionOptions = {
        element: getElementLabel(target) || target.name || target.tagName.toLowerCase(),
        elementId: target.id || undefined,
        metadata: {
            ...(target.name ? { field_name: target.name } : {}),
            ...(target instanceof HTMLInputElement &&
            target.type === 'number' &&
            target.value.trim() &&
            Number.isFinite(Number(target.value)) &&
            /pax|adult|child|senior|guest|person|quantity/.test(fieldName)
                ? { selected_count: Number(target.value) }
                : {}),
            ...(target instanceof HTMLInputElement && (target.type === 'checkbox' || target.getAttribute('role') === 'switch')
                ? { checked: target.checked }
                : {}),
        },
    };

    if (target instanceof HTMLInputElement && target.type === 'date') {
        track('selected_date', options);
    } else if (
        target instanceof HTMLInputElement &&
        target.type === 'number' &&
        target.value.trim() &&
        /pax|adult|child|senior|guest|person|quantity/.test(fieldName)
    ) {
        track('selected_pax', options);
    } else if (target instanceof HTMLSelectElement && /filter|municipality|category/.test(fieldName)) {
        track('applied_filter', options);
    } else if (
        target instanceof HTMLInputElement &&
        target.type === 'checkbox' &&
        /filter|municipality|category/.test(fieldName + ' ' + (target.closest('[data-filter], [class*="filter"]')?.textContent ?? '').toLowerCase())
    ) {
        track('applied_filter', options);
    }
}

function captureSubmit(event: SubmitEvent): void {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) {
        return;
    }

    const options: InteractionOptions = {
        element: form.id || form.getAttribute('name') || 'form',
        elementId: form.id || undefined,
        metadata: getFormMetadata(form),
    };

    const submitter = event.submitter instanceof Element ? event.submitter : undefined;
    const semanticEvent = getFormEvent(form, submitter);
    if (semanticEvent) {
        track(semanticEvent, options);
        if (semanticEvent === 'used_search') {
            pendingSearch = {
                page: window.location.pathname,
                expiresAt: Date.now() + maxSearchAttributionAgeMs,
            };
        }
    }
}

function handlePageNavigation(pageUrl: string, component?: string): void {
    const path = new URL(pageUrl, window.location.origin).pathname;
    const nextScreen = component ?? getScreen();
    if (currentPage === path && currentScreen === nextScreen) return;
    if (currentPage !== path) {
        pendingSearch = null;
        guestInfoStartedPage = '';
    }
    currentScreen = component ?? getScreen();
    currentPage = path;
    const browseEvent = getPageEvent(path, component ?? currentScreen);

    if (browseEvent) {
        track(browseEvent, {
            page: path,
            screen: currentScreen,
        });
    }
}

function initialize(): void {
    if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
        return;
    }
    initialized = true;

    sessionId = getOrCreateId(window.sessionStorage, sessionStorageKey, 'web');
    anonymousId = getOrCreateId(window.localStorage, anonymousStorageKey, 'anon');
    queue = readQueue();

    document.addEventListener('click', captureClick, true);
    document.addEventListener('focusin', captureFocus, true);
    document.addEventListener('change', captureChange, true);
    document.addEventListener('submit', captureSubmit, true);
    window.setInterval(() => void flush(), flushIntervalMs);
    void flush();
}

const interactionTracker = {
    initialize,
    track,
    handlePageNavigation,
};

export default interactionTracker;
