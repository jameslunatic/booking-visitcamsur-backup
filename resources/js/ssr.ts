import { createInertiaApp } from '@inertiajs/vue3';
import createServer from '@inertiajs/vue3/server';
import { renderToString } from '@vue/server-renderer';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createSSRApp, DefineComponent, h } from 'vue';
import { ZiggyVue } from 'ziggy-js';
import ScrollToTop from './components/ScrollToTop.vue';
import { i18n } from './utils/i18n';

createServer((page) => {
    // Make Ziggy available globally so direct `import { route } from 'ziggy-js'`
    // calls inside components work during SSR (in the browser this is normally
    // set on window by the Ziggy blade directive — but on the server there is
    // no window/document for it to attach to).
    (globalThis as any).Ziggy = {
        ...page.props.ziggy,
        location: page.props.ziggy.location,
    };

    return createInertiaApp({
        page,
        render: renderToString,
        // Per-page <Head> titles are already fully branded ("... | VisitCamSur"),
        // so use them as-is. Untitled pages fall back to the site name.
        title: (title) => title || 'VisitCamSur | Book CamSur Tours, Hotels & Packages',
        resolve: resolvePage,
        setup: ({ App, props, plugin }) =>
            createSSRApp({ render: () => [h(App, props), h(ScrollToTop)] })
                .use(plugin)
                .use(ZiggyVue, {
                    ...page.props.ziggy,
                    location: new URL(page.props.ziggy.location),
                })
                .use(i18n, { initialLocale: page.props.currentLocale }),
    });
}, { cluster: true });

function resolvePage(name: string) {
    const pages = import.meta.glob<DefineComponent>('./pages/**/*.vue');

    return resolvePageComponent<DefineComponent>(`./pages/${name}.vue`, pages);
}
