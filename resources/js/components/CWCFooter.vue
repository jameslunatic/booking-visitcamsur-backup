<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <footer class="bg-[#338cea] pt-6 md:pt-12 lg:pt-16">
        <div class="flex flex-col items-center justify-center gap-6 px-4 md:gap-8 lg:flex-row lg:gap-24">
            <img :src="'/images/logo_yellow.png'" :alt="$t('footer.logoAlt')" class="mb-4 h-auto w-auto max-w-32 md:max-w-36 lg:mb-0 lg:max-w-40" />
            <div class="flex flex-col items-start justify-center gap-6 px-2 sm:flex-row sm:px-4 md:gap-8 lg:gap-34">
                <div class="flex flex-col gap-y-2 md:gap-y-3">
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.about') }}</h2>
                    <Link :href="route('privacy')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">
                            {{ $t('footer.privacyPolicy') }}
                        </p></Link
                    >
                    <Link :href="route('terms')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.termsOfUse') }}</p></Link
                    >
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.about') }}</h2>
                    <Link :href="route('privacy')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">
                            {{ $t('footer.privacyPolicy') }}
                        </p></Link
                    >
                    <Link :href="route('terms')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.termsOfUse') }}</p></Link
                    >
                </div>

                <div class="flex flex-col gap-y-2 md:gap-y-3">
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.support') }}</h2>
                    <Link :href="route('help')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.helpCenter') }}</p></Link
                    >
                    <Link :href="route('contact')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.contactUs') }}</p></Link
                    >
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.support') }}</h2>
                    <Link :href="route('help')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.helpCenter') }}</p></Link
                    >
                    <Link :href="route('contact')"
                        ><p class="text-sm text-slate-100 transition-colors hover:text-slate-300 md:text-base">{{ $t('footer.contactUs') }}</p></Link
                    >
                </div>

                <div class="flex flex-col gap-y-2 md:gap-y-3">
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.socialMedia') }}</h2>
                    <h2 class="text-lg font-semibold text-slate-100 md:text-xl lg:text-2xl">{{ $t('footer.socialMedia') }}</h2>
                    <div class="flex flex-row gap-x-2 md:gap-x-3">
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href="https://www.facebook.com/VisitCamsur/"
                            :aria-label="$t('footer.facebook')"
                            class="transition-opacity hover:opacity-80"
                        >
                            <img src="/images/fbNew.svg" :alt="$t('footer.facebook')" class="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
                        </a>
                        <a
                            href="https://x.com/visitcamsur"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="$t('footer.x')"
                            class="transition-opacity hover:opacity-80"
                        >
                            <img src="/images/XNew.svg" :alt="$t('footer.x')" class="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
                        </a>
                        <a
                            href="https://www.instagram.com/visitcamsur/"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="$t('footer.instagram')"
                            class="transition-opacity hover:opacity-80"
                        >
                            <img src="/images/instaNew.svg" :alt="$t('footer.instagram')" class="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
                        </a>
                        <a
                            href="https://www.youtube.com/@VisitCamSurPH"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="$t('footer.youtube')"
                            class="transition-opacity hover:opacity-80"
                        >
                            <img src="/images/ytNew.svg" :alt="$t('footer.youtube')" class="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
                        </a>
                        <a
                            href="https://www.tiktok.com/@visitcamsurph"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="$t('footer.tiktok')"
                            class="transition-opacity hover:opacity-80"
                        >
                            <img src="/images/tiktokNew.svg" :alt="$t('footer.tiktok')" class="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
        <div
            class="mx-auto mt-6 flex max-w-5xl flex-row items-center justify-center gap-24 border-t border-slate-100/20 px-4 py-4 md:mt-8 md:py-6 lg:mt-10"
        >
            <p class="text-center text-xs text-slate-100 md:text-sm">{{ $t('footer.copyright', { year: new Date().getFullYear() }) }}</p>
            <p class="text-center text-xs text-slate-100 md:text-sm">{{ $t('footer.copyright', { year: new Date().getFullYear() }) }}</p>
        </div>
    </footer>
</template>
