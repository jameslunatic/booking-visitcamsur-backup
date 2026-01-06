<script setup lang="ts">
import { onMounted } from "vue";
import AppLayout from '@/layouts/app/AppSidebarLayout.vue';
import type { BreadcrumbItemType } from '@/types';
import { useKommunicate } from "@/composables/useKommunicate";

interface Props {
    breadcrumbs?: BreadcrumbItemType[];
}

withDefaults(defineProps<Props>(), {
    breadcrumbs: () => [],
});

onMounted(() => {
    if (window.kommunicate) return; // prevent duplicate load

    (function (d, m) {
        const kommunicateSettings = {
            appId: "26e2f113569e44b63f37dba2c8e5d5893",
            popupWidget: true,
            automaticChatOpenOnNavigation: true,
        };

        const s = d.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://widget.kommunicate.io/kommunicate-widget-3.0.min.js";

        const h = d.getElementsByTagName("head")[0];
        h.appendChild(s);

        window.kommunicate = m;
        m._globals = kommunicateSettings;
    })(document, window.kommunicate || {});
});

</script>

<template>
    <AppLayout :breadcrumbs="breadcrumbs">
        <slot />
    </AppLayout>
</template>
