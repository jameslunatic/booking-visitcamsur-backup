<script setup lang="ts">
import { emphasizeFaqText, type FaqBlock } from '@/data/faqs';

defineProps<{
    blocks: FaqBlock[];
}>();
</script>

<template>
    <div class="space-y-4 text-lg leading-8 text-slate-900">
        <template v-for="(block, index) in blocks" :key="index">
            <p v-if="block.type === 'paragraph'">
                <template v-for="(part, partIndex) in emphasizeFaqText(block.text)" :key="partIndex">
                    <strong v-if="part.emphasis" class="font-bold text-[#035095]">{{ part.text }}</strong>
                    <template v-else>{{ part.text }}</template>
                </template>
            </p>
            <ul v-else class="list-disc space-y-2 pl-6 marker:text-[#035095]">
                <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
                    <template v-for="(part, partIndex) in emphasizeFaqText(item)" :key="partIndex">
                        <strong v-if="part.emphasis" class="font-bold text-[#035095]">{{ part.text }}</strong>
                        <template v-else>{{ part.text }}</template>
                    </template>
                </li>
            </ul>
        </template>
    </div>
</template>
