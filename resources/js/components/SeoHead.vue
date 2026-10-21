<script lang="ts">
import { jsonLdScript, pageTitle, type JsonLd } from '@/utils/seo';
import { Head } from '@inertiajs/vue3';
import { defineComponent, h } from 'vue';

function meta(name: string, content: string, property = false) {
    return h('meta', property ? { property: name, content } : { name, content });
}

export default defineComponent({
    name: 'SeoHead',
    props: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        canonical: { type: String, required: true },
        image: { type: String, default: '' },
        ogType: { type: String, default: 'website' },
        jsonLd: { type: [Object, Array] as unknown as () => JsonLd | JsonLd[] | null, default: null },
    },
    setup(props) {
        return () => {
            const documentTitle = pageTitle(props.title);
            const script = jsonLdScript(props.jsonLd);
            const nodes = [
                meta('description', props.description),
                props.canonical ? h('link', { rel: 'canonical', href: props.canonical }) : null,
                meta('og:type', props.ogType, true),
                props.canonical ? meta('og:url', props.canonical, true) : null,
                meta('og:title', documentTitle, true),
                meta('og:description', props.description, true),
                props.image ? meta('og:image', props.image, true) : null,
                meta('twitter:card', 'summary_large_image'),
                meta('twitter:title', documentTitle),
                meta('twitter:description', props.description),
                props.image ? meta('twitter:image', props.image) : null,
                script ? h('script', { type: 'application/ld+json', 'head-key': 'jsonld' }, script) : null,
            ];

            return h(Head, { title: documentTitle }, () => nodes.filter(Boolean));
        };
    },
});
</script>
