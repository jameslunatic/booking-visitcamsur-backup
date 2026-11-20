import '../css/app.css';
import 'pannellum/build/pannellum.css';

import { createInertiaApp, router } from '@inertiajs/vue3';
import axios from 'axios';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import type { DefineComponent } from 'vue';
import { createApp, h } from 'vue';
import { ZiggyVue } from 'ziggy-js';
import ScrollToTop from './components/ScrollToTop.vue';
import { initializeTheme } from './composables/useAppearance';
import interactionTracker from './services/interactionTracker';
import { i18n } from './utils/i18n';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => title || 'VisitCamSur | Book CamSur Tours, Hotels & Packages',
    resolve: (name) => resolvePageComponent(`./pages/${name}.vue`, import.meta.glob<DefineComponent>('./pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const token = localStorage.getItem('token');
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }

        interactionTracker.initialize();
        interactionTracker.handlePageNavigation(props.initialPage.url, props.initialPage.component);
        let keepScroll = false;
        router.on('start', (event) => {
            keepScroll = event.detail.visit.preserveScroll === true;
        });
        router.on('navigate', (event) => {
            interactionTracker.handlePageNavigation(event.detail.page.url, event.detail.page.component);
            if (keepScroll) return;
            requestAnimationFrame(() => {
                const scroller = document.getElementById('app');
                if (!scroller) return;
                const hash = window.location.hash;
                if (hash.length > 1) {
                    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
                    if (target) {
                        scroller.scrollTop = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
                        return;
                    }
                }
                scroller.scrollTop = 0;
            });
        });

        createApp({ render: () => [h(App, props), h(ScrollToTop)] })
            .use(plugin)
            .use(ZiggyVue)
            .use(i18n, { initialLocale: props.initialPage.props.currentLocale })
            .mount(el);
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on page load...
initializeTheme();
