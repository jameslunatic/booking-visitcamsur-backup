<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
</script>



<template>
    <footer class="mt-8 md:mt-10 app-footer py-6 md:py-8">
        <div class="container mx-auto max-w-6xl px-4">
            <div class="mb-6 md:mb-8 border-t border-gray-200/40 pt-4 text-left text-xs text-gray-400"></div>
            <div class="flex flex-col items-center gap-8 md:gap-12 lg:gap-36 md:flex-row md:items-start">
                <img src="/images/logo_black.png" alt="Visit CamSur Logo" class="mr-0 md:mr-12 mb-4 h-16 md:h-24" />
                <div class="flex flex-col sm:flex-row gap-12 md:gap-24 lg:gap-36 text-sm text-gray-600 w-full md:w-auto">
                    <div class="grid grid-cols-2 gap-6 sm:flex sm:flex-row w-full sm:w-auto md:gap-24 lg:gap-36">
                        <div class="text-center sm:text-left">
                            <div class="mb-2 md:mb-1 font-semibold">About</div>
                            <ul>
                                <li class="mb-1"><Link :href="route('privacy')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Privacy Policy</p></Link></li>
                                <li class="mb-1"><Link :href="route('terms')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Terms of Use</p></Link></li>
                            </ul>
                        </div>
                        <div class="text-center sm:text-left">
                            <div class="mb-2 md:mb-1 font-semibold">Support</div>
                            <ul class="space-y-1">
                                <li class="mb-1"><Link :href="route('help')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Help Center</p></Link></li>
                                <li class="mb-1"><Link :href="route('contact')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Contact Us</p></Link></li>
                                <!-- <div class="mb-1"><Link :href="route('chat')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Chat with us</p></Link></div>
                                <div class="mb-1"><Link :href="route('setting')"><p class="hover:text-[var(--color-skyblue)] transition-colors">Setting</p></Link></div> -->
                            </ul>
                        </div>
                    </div>
                    <div class="text-center sm:text-left">
                        <div class="mb-2 md:mb-1 font-semibold">Social Media</div>
                        <div class="mt-2 md:mt-1 flex gap-2 justify-center sm:justify-start">
                            <a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/VisitCamsur/" aria-label="Facebook" class="hover:opacity-80 transition-opacity">
                                <img src="/images/fbNew.svg" alt="Facebook" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a href="https://x.com/visitcamsur" target="_blank" rel="noopener noreferrer"  aria-label="X" class="hover:opacity-80 transition-opacity">
                                <img src="/images/XNew.svg" alt="X" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a href="https://www.instagram.com/visitcamsur/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="hover:opacity-80 transition-opacity">
                                <img src="/images/instaNew.svg" alt="Instagram" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a href="https://www.youtube.com/@VisitCamSurPH" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="hover:opacity-80 transition-opacity">
                                <img src="/images/ytNew.svg" alt="YouTube" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                            <a href="https://www.tiktok.com/@visitcamsurph" target="_blank" rel="noopener noreferrer" aria-label="Tiktok" class="hover:opacity-80 transition-opacity">
                                <img src="/images/tiktokNew.svg" alt="Tiktok" class="h-6 w-6 md:h-7 md:w-7" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="mt-6 md:mt-8 border-t border-gray-200/40 pt-4 text-center md:text-left text-xs text-gray-400">© 2025 VisitCamSur. All rights reserved.</div>
        </div>
    </footer>
</template>

<script setup lang="ts"></script>
