<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <footer class="z-20">
        <div class="container bg-[#4b8dea] mx-auto max-w-full px-4">
            <div class="mb-6 border-t border-gray-200/40 pt-4 text-left text-xs text-white md:mb-8"></div>
            <div class="flex flex-col items-center gap-8 md:flex-row justify-center md:gap-12 lg:gap-36">
                <img src="/images/logo_yellow.png" :alt="$t('footer.logoAlt')" class="mr-0 mb-4 h-auto w-24" />
                <div class="flex w-full flex-col gap-12 text-sm text-white sm:flex-row md:w-auto md:gap-24 lg:gap-36">
                    <div class="grid w-full grid-cols-2 gap-6 sm:flex sm:w-auto sm:flex-row md:gap-24 lg:gap-36">
                        <div class="text-center sm:text-left">
                            <div class="mb-2 font-semibold md:mb-1">{{ $t('footer.about') }}</div>
                            <ul>
                                <li class="mb-1">
                                    <Link :href="route('privacy')"
                                        ><p class="transition-colors hover:text-[var(--color-skyblue)]">{{ $t('footer.privacyPolicy') }}</p></Link
                                    >
                                </li>
                                <li class="mb-1">
                                    <Link :href="route('terms')"
                                        ><p class="transition-colors hover:text-[var(--color-skyblue)]">{{ $t('footer.termsOfUse') }}</p></Link
                                    >
                                </li>
                            </ul>
                        </div>
                        <div class="text-center sm:text-left">
                            <div class="mb-2 font-semibold md:mb-1">{{ $t('footer.support') }}</div>
                            <ul class="space-y-1">
                                <li class="mb-1">
                                    <Link :href="route('help')"><p class="transition-colors hover:text-[var(--color-skyblue)]">{{ $t('footer.helpCenter') }}</p></Link>
                                </li>
                                <li class="mb-1">
                                    <Link :href="route('faqs')"><p class="transition-colors hover:text-[var(--color-skyblue)]">{{ $t('footer.faq') }}</p></Link>
                                </li>
                                <li class="mb-1">
                                    <Link :href="route('contact')"
                                        ><p class="transition-colors hover:text-[var(--color-skyblue)]">{{ $t('footer.contactUs') }}</p></Link
                                    >
                                </li>
                                <!-- <div class="mb-1"><Link :href="route('chat')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Chat with us</p></Link></div>
                                <div class="mb-1"><Link :href="route('setting')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Setting</p></Link></div> -->
                            </ul>
                        </div>
                    </div>
                    <div class="text-center sm:text-left">
                        <div class="mb-2 font-semibold md:mb-1">{{ $t('footer.socialMedia') }}</div>
                        <div class="mt-2 flex justify-center gap-2 sm:justify-start md:mt-1">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.facebook.com/VisitCamsur/"
                                aria-label="Facebook"
                                class="transition-opacity hover:opacity-80"
                            >
                                <img src="/images/fbNew.svg" alt="Facebook" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a
                                href="https://x.com/visitcamsur"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                                class="transition-opacity hover:opacity-80"
                            >
                                <img src="/images/XNew.svg" alt="X" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a
                                href="https://www.instagram.com/visitcamsur/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                class="transition-opacity hover:opacity-80"
                            >
                                <img src="/images/instaNew.svg" alt="Instagram" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a
                                href="https://www.youtube.com/@VisitCamSurPH"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                class="transition-opacity hover:opacity-80"
                            >
                                <img src="/images/ytNew.svg" alt="YouTube" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a
                                href="https://www.tiktok.com/@visitcamsurph"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Tiktok"
                                class="transition-opacity hover:opacity-80"
                            >
                                <img src="/images/tiktokNew.svg" alt="Tiktok" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-6 border-t border-gray-200/40 py-4 text-center justify-center mx-auto max-w-full text-xs text-white md:mt-8 md:text-center">
                {{ $t('footer.copyright', { year: new Date().getFullYear() }) }}
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts"></script>
