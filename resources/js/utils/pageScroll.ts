/** The page region under the navigation bar. The window itself does not scroll. */
export function pageScroller(): HTMLElement | null {
    return document.getElementById('app');
}

export function pageScrollTop(): number {
    const scroller = pageScroller();
    return scroller ? scroller.scrollTop : window.scrollY;
}

export function scrollPageTo(top: number, behavior: ScrollBehavior = 'auto') {
    const scroller = pageScroller();
    if (scroller) scroller.scrollTo({ top, behavior });
    else window.scrollTo({ top, behavior });
}

/** Distance from the top of the page scroller to the element. */
export function pageOffsetTop(el: HTMLElement): number {
    const scroller = pageScroller();
    if (!scroller) return el.getBoundingClientRect().top + window.scrollY;
    return el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
}

export function bindPageScroll(handler: () => void): () => void {
    const scroller: HTMLElement | Window = pageScroller() ?? window;
    scroller.addEventListener('scroll', handler, { passive: true });
    return () => scroller.removeEventListener('scroll', handler);
}
