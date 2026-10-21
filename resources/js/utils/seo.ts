const BRAND_SUFFIX = ' | VisitCamSur';

export function limitSeoTitle(value: string, maxLength = 60): string {
    const title = value.replace(/\s+/g, ' ').trim();
    if (title.length <= maxLength) return title;

    const suffix = title.includes('VisitCamSur') ? BRAND_SUFFIX : '';
    const available = maxLength - suffix.length - 3;
    return `${title.slice(0, available).trimEnd()}...${suffix}`;
}
