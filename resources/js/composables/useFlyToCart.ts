/**
 * Small "item flies into the cart" animation. Purely visual: it never changes cart state.
 * The target is the visible header element marked with `data-cart-target`; without one
 * (or with reduced motion) nothing flies and only the pulse runs.
 */
function visibleTarget(): HTMLElement | null {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-cart-target]'));
    return targets.find((el) => el.getBoundingClientRect().width > 0) ?? null;
}

function pulse(el: HTMLElement | null) {
    el?.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'ease-out' });
}

export function flyToCart(source: HTMLElement | null) {
    if (typeof document === 'undefined' || !source) return;

    const target = visibleTarget();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!target || reduced || !source.animate) {
        pulse(target);
        return;
    }

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const size = 18;

    const dot = document.createElement('div');
    dot.setAttribute('aria-hidden', 'true');
    Object.assign(dot.style, {
        position: 'fixed',
        left: `${from.left + from.width / 2 - size / 2}px`,
        top: `${from.top + from.height / 2 - size / 2}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '9999px',
        background: '#65cec8',
        boxShadow: '0 2px 8px rgba(0,0,0,.25)',
        pointerEvents: 'none',
        zIndex: '9999',
    });
    document.body.appendChild(dot);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    const animation = dot.animate(
        [
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0.35)`, opacity: 0.4 },
        ],
        { duration: 650, easing: 'cubic-bezier(0.5, 0, 0.75, 0)' },
    );

    const done = () => {
        dot.remove();
        pulse(target);
    };
    animation.onfinish = done;
    animation.oncancel = done;
}
