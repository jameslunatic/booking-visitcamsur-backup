<template>
    <div
        class="relative flex min-h-screen flex-col bg-gradient-to-b from-[var(--color-skyblue)] via-[var(--color-skyblue-light)] to-transparent"
        style="background: linear-gradient(to bottom, var(--color-skyblue) 0%, var(--color-skyblue-light) 30%, transparent 60%)"
    >
        <!-- Background Image Overlay -->
        <div
            class="pointer-events-none absolute top-0 left-0 h-96 w-full bg-cover bg-center bg-no-repeat opacity-30"
            style="background-image: url('/images/bgg.png')"
        ></div>

        <div class="flex min-h-screen flex-col">
            <Head>
                <title>{{ seoTitle }}</title>
                <meta name="description" :content="seoDescription" />
                <link rel="canonical" :href="canonicalUrl" />

                <meta property="og:type" content="product" />
                <meta property="og:url" :content="canonicalUrl" />
                <meta property="og:title" :content="seoTitle" />
                <meta property="og:description" :content="seoDescription" />
                <meta property="og:image" :content="seoImage" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" :content="seoTitle" />
                <meta name="twitter:description" :content="seoDescription" />
                <meta name="twitter:image" :content="seoImage" />

                <component v-if="productStructuredData" :is="'script'" type="application/ld+json" v-html="productStructuredData"></component>
            </Head>
                <ToastContainer />
                <AppHeader :user="user" :isLoading="isLoadingUser" />
                <!-- <CategoryIcons /> -->

                <!-- <CategoryIcons /> -->
                <main class="flex-1">
                    <div v-if="loading" class="flex h-96 items-center justify-center">{{ $t('common.loading') }}</div>
                    <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
                    <div v-else class="mx-auto max-w-6xl px-4 py-4 md:p-4">
                        <!-- Breadcrumb -->
                        <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                        <!-- Title -->
                        <h1 class="mb-2 text-xl font-bold text-slate-900 md:text-2xl">{{ pkg.title }}</h1>

                        <span class="rounded-full border border-purple-300 bg-purple-400/30 px-4 py-1 text-xs">{{
                            pkg.activity ?? $t('packageDetails.adventure')
                        }}</span>
                        <!-- Info Row: Location, Heart, Comment, Share -->
                        <div class="mt-7 mb-4 flex flex-wrap items-center gap-3 text-slate-500 md:gap-6">
                            <div class="flex items-center gap-1">
                                <LocationIcon class="h-4 w-4 shrink-0 text-[var(--color-skyblue)] md:h-5 md:w-5" />
                                <span class="text-xs text-slate-600 md:text-sm">{{ pkg.location }}</span>
                            </div>
                            <div
                                class="flex cursor-pointer items-center gap-1 transition-transform hover:scale-110"
                                @click="toggleLike(pkg.id, $event)"
                                :class="{ 'opacity-50': likingPackages.has(pkg.id) }"
                            >
                                <HeartIcon class="h-4 w-4 shrink-0 md:h-5 md:w-5" :class="{ 'filter-red': isLiked(pkg.id) }" />
                                <span class="text-xs md:text-sm">{{ pkg.likes_count ?? 0 }}</span>
                            </div>
                            <!-- <div class="flex items-center gap-1">
                                <CommentIcon class="h-4 w-4 md:h-5 md:w-5" />
                                <span class="text-xs md:text-sm">1.1k</span>
                            </div> -->
                            <!-- <div
                                class="flex items-center gap-1 cursor-pointer hover:scale-110 transition-transform"
                                @click="incrementShare(pkg.id, $event)"
                                :class="{ 'opacity-50': sharingPackages.has(pkg.id) }"
                            >
                                <ShareIcon class="h-4 w-4 shrink-0 md:h-4 md:w-4" />
                                <span class="text-xs md:text-sm">{{ pkg.share_count ?? 0 }}</span>
                            </div> -->
                        </div>
                        <!-- Image Gallery -->
                        <Card class="mb-5 h-full overflow-hidden">
                            <div class="relative h-[400px] w-full overflow-hidden rounded-xl bg-white md:h-[500px]">
                                <div
                                    v-if="pkg?.images?.length"
                                    class="grid h-full grid-cols-1 grid-rows-[minmax(0,1fr)_100px] gap-2 md:grid-cols-[2fr_1fr] md:grid-rows-1"
                                >
                                    <div
                                        class="group relative min-h-0 cursor-zoom-in overflow-hidden bg-white"
                                        :class="pkg.images.length === 1 ? 'md:col-span-2' : ''"
                                        @click="openImageModal"
                                    >
                                        <img
                                            :src="getImageUrl(pkg.images[currentIndex])"
                                            :alt="`${pkg.title} - Photo ${currentIndex + 1}`"
                                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                            @error="onImageError"
                                        />
                                        <div
                                            v-if="pkg.images.length > 1"
                                            class="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm md:bottom-4 md:left-4"
                                        >
                                            {{ currentIndex + 1 }} / {{ pkg.images.length }} Photos
                                        </div>
                                        <button
                                            v-if="pkg.images.length > 1"
                                            type="button"
                                            aria-label="Previous photo"
                                            class="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white shadow-md backdrop-blur-sm transition hover:bg-black/75 focus:ring-2 focus:ring-white focus:outline-none md:left-4 md:h-11 md:w-11"
                                            @click.stop="previousImage"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>
                                        <button
                                            v-if="pkg.images.length > 1"
                                            type="button"
                                            aria-label="Next photo"
                                            class="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white shadow-md backdrop-blur-sm transition hover:bg-black/75 focus:ring-2 focus:ring-white focus:outline-none md:right-4 md:h-11 md:w-11"
                                            @click.stop="nextImage"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div v-if="pkg.images.length > 1" class="flex min-h-0 min-w-0 flex-row gap-2 overflow-hidden md:flex-col">
                                        <button
                                            type="button"
                                            class="group relative min-h-0 min-w-0 flex-1 overflow-hidden bg-white"
                                            :aria-label="`View photo ${(currentIndex + 1) % pkg.images.length + 1}`"
                                            @click="currentIndex = (currentIndex + 1) % pkg.images.length"
                                        >
                                            <img
                                                :src="getImageUrl(pkg.images[(currentIndex + 1) % pkg.images.length])"
                                                :alt="`${pkg.title} - Additional photo`"
                                                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                @error="onImageError"
                                            />
                                            <div class="absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></div>
                                        </button>
                                        <button
                                            v-if="pkg.images.length > 2"
                                            type="button"
                                            class="group relative min-h-0 min-w-0 flex-1 overflow-hidden bg-white"
                                            :aria-label="`View photo ${(currentIndex + 2) % pkg.images.length + 1}`"
                                            @click="currentIndex = (currentIndex + 2) % pkg.images.length"
                                        >
                                            <img
                                                :src="getImageUrl(pkg.images[(currentIndex + 2) % pkg.images.length])"
                                                :alt="`${pkg.title} - Additional photo`"
                                                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                @error="onImageError"
                                            />
                                            <div
                                                v-if="pkg.images.length > 3"
                                                class="absolute inset-0 flex items-center justify-center bg-black/45 text-sm font-semibold text-white transition group-hover:bg-black/55"
                                            >
                                                +{{ pkg.images.length - 3 }} more photos
                                            </div>
                                        </button>
                                    </div>
                                </div>
                                <div v-else class="flex h-full w-full items-center justify-center bg-white">
                                    <img src="/images/logo_blue.png" :alt="pkg.title" class="max-h-full max-w-full object-contain" @error="onImageError" />
                                </div>
                                <div
                                    v-if="isImageModalOpen"
                                    ref="imageModal"
                                    tabindex="0"
                                    class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 outline-none"
                                    @click.self="closeImageModal"
                                    @keydown.esc="closeImageModal"
                                >
                                    <button
                                        type="button"
                                        class="absolute top-4 right-4 z-10 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/20"
                                        aria-label="Close image viewer"
                                        @click="closeImageModal"
                                    >
                                        &times;
                                    </button>
                                    <button
                                        v-if="pkg?.images?.length > 1"
                                        type="button"
                                        class="absolute left-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 md:left-6"
                                        aria-label="Previous image"
                                        @click="previousImage"
                                    >
                                        &#8249;
                                    </button>
                                    <img
                                        :src="getImageUrl(pkg?.images?.[currentIndex])"
                                        alt="Enlarged package image"
                                        class="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
                                        @error="onImageError"
                                    />
                                    <button
                                        v-if="pkg?.images?.length > 1"
                                        type="button"
                                        class="absolute right-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 md:right-6"
                                        aria-label="Next image"
                                        @click="nextImage"
                                    >
                                        &#8250;
                                    </button>
                                </div>
                            </div>
                        </Card>
                        <!-- Info Row: Rating, Duration, Max -->
                        <div class="mt-3 mb-4 flex flex-wrap items-center gap-3 text-slate-700 md:gap-6">
                            <!-- Rating hidden as requested -->
                            <div v-if="Number(pkg.average_rating) > 0" class="flex items-center gap-1">
                                <svg class="h-4 w-4 text-yellow-400 md:h-5 md:w-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                    />
                                </svg>
                                <span class="text-sm font-semibold md:text-base">{{ pkg.average_rating }}</span>
                                <span class="text-xs text-slate-400 md:text-sm">/ 5</span>
                            </div>
                            <div class="flex items-center gap-1">
                                <svg
                                    class="h-4 w-4 text-slate-400 md:h-5 md:w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                </svg>
                                <span class="text-sm md:text-base">{{ $t('packageDetails.oneDay') }}</span>
                            </div>
                            <div class="flex items-center gap-1">
                                <svg
                                    class="h-4 w-4 text-slate-400 md:h-5 md:w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                                <span class="text-sm md:text-base">{{ $t('packageDetails.maxPeople', { count: pkg.max_people || 8 }) }}</span>
                            </div>
                        </div>
                        <!-- Description Box -->
                        <div class="mb-6 rounded-lg bg-blue-50 p-3 text-slate-700 md:rounded-xl md:p-4">
                            <div class="text-sm md:text-base">
                                <span v-if="!showFullDescription">
                                    {{ shortDescription }}
                                    <button
                                        v-if="isDescriptionLong"
                                        @click="showFullDescription = true"
                                        class="ml-2 text-sm font-semibold text-blue-600 md:text-base"
                                    >
                                        {{ $t('common.seeMore') }}
                                    </button>
                                </span>
                                <span v-else>
                                    {{ pkg.description }}
                                    <button @click="showFullDescription = false" class="ml-2 text-sm font-semibold text-blue-600 md:text-base">
                                        {{ $t('common.seeLess') }}
                                    </button>
                                </span>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="my-6 md:my-8">
                            <div class="flex flex-col gap-3 sm:flex-row">
                                <button
                                    @click="addToTripCart"
                                    :disabled="isInCart"
                                    :class="[
                                        'flex-1 rounded-lg py-3 text-sm font-semibold transition-colors',
                                        isInCart
                                            ? 'cursor-not-allowed border border-green-300 bg-green-50 text-green-700'
                                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                    ]"
                                >
                                    <span v-if="isInCart" class="flex items-center justify-center gap-2">
                                        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        {{ $t('cart.added') }}
                                    </span>
                                    <span v-else>{{ $t('actions.addToTripCart') }}</span>
                                </button>
                                <button
                                    @click="navigateToBooking"
                                    class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                                >
                                    {{ $t('actions.book') }}
                                </button>
                            </div>
                        </div>
                        <!-- Inclusions -->
                        <div class="my-6 md:my-8">
                            <div v-if="pkg && pkg.inclusions">
                                <div class="mb-3 flex items-center gap-2 md:mb-4">
                                    <!-- Plus Icon with Box Background -->
                                    <div class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-[var(--color-skyblue)]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke-width="2"
                                            stroke="currentColor"
                                            class="h-4 w-4 text-white"
                                        >
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </div>
                                    <span class="text-base font-semibold text-slate-900 md:text-lg">{{ $t('packageDetails.inclusions') }}</span>
                                </div>
                                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                                    <div
                                        v-for="inc in pkg.inclusions ?? []"
                                        :key="inc.id"
                                        class="flex items-center gap-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 transition-colors hover:border-blue-200"
                                    >
                                        <div class="flex-shrink-0">
                                            <div class="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-skyblue)]">
                                                <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>
                                        <span class="text-sm font-medium text-slate-800 md:text-base">{{ inc.title }}</span>
                                    </div>
                                </div>
                            </div>
                            <div
                                v-else
                                class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8"
                            >
                                <div class="mb-3">
                                    <svg class="h-12 w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="1.5"
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 class="mb-1 text-sm font-medium text-slate-600">{{ $t('packageDetails.noInclusions') }}</h3>
                                <p class="max-w-xs text-center text-xs text-slate-500">
                                    {{ $t('packageDetails.inclusionsHint') }}
                                </p>
                            </div>
                        </div>
                        <!-- Itinerary -->
                        <div class="my-6 md:my-8">
                            <div v-if="pkg.itinerary_items && pkg.itinerary_items.length">
                                <div class="flex items-center gap-2 md:mb-4">
                                    <!-- Plus Icon with Box Background -->
                                    <div class="flex h-6 w-6 cursor-pointer items-center justify-center">
                                        <svg width="65" height="73" viewBox="0 0 65 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M64.0086 30.0001H63.9976L64.0086 30.0201C64.0086 30.0201 64.2896 40.0001 55.0086 40.0001H11.0086C11.0086 40.0001 6.00864 40.2501 6.00864 44.0001V56.0001C6.00864 56.0101 6.00864 56.0101 6.00864 56.0201C6.00864 59.7601 11.0086 60.0101 11.0086 60.0101H18.0086V60.0001H43.3206C43.9205 57.5507 45.3818 55.399 47.4375 53.9383C49.4932 52.4777 52.006 51.8055 54.5164 52.045C57.0268 52.2845 59.3671 53.4196 61.1096 55.2425C62.8521 57.0655 63.8802 59.4546 64.0062 61.9732C64.1321 64.4919 63.3474 66.9719 61.7954 68.9596C60.2435 70.9473 58.028 72.31 55.554 72.7987C53.08 73.2874 50.5128 72.8693 48.3217 71.6209C46.1305 70.3726 44.4618 68.3775 43.6206 66.0001H9.00864C-0.272358 66.0001 0.00864182 56.0201 0.00864182 56.0201L0.0196434 56.0001H0.00864182V44.0001C0.00864182 44.0001 -0.272358 34.0001 9.00864 34.0001H53.0086V34.0101C53.0086 34.0101 58.0086 33.7601 58.0086 30.0201C58.0086 30.0101 58.0086 30.0101 58.0086 30.0001V18.0001C58.0086 14.2501 53.0086 14.0001 53.0086 14.0001H20.3986C19.5575 16.3775 17.8888 18.3726 15.6976 19.6209C13.5065 20.8693 10.9392 21.2874 8.46525 20.7987C5.99126 20.31 3.77579 18.9473 2.22385 16.9596C0.671908 14.9719 -0.112823 12.4919 0.0131088 9.97324C0.139041 7.4546 1.16722 5.0655 2.9097 3.24253C4.65217 1.41956 6.99253 0.284492 9.50292 0.0450216C12.0133 -0.194449 14.526 0.477678 16.5817 1.93833C18.6374 3.39899 20.0988 5.55069 20.6986 8.0001H55.0086C64.2896 8.0001 64.0086 18.0001 64.0086 18.0001V30.0001Z"
                                                fill="#2eb9f2"
                                            />
                                        </svg>
                                    </div>
                                    <span class="text-base font-semibold text-slate-900 md:text-lg">{{ $t('packageDetails.itinerary') }}</span>
                                </div>
                                <div v-if="pkg.duration_days > 1" class="flex flex-col gap-10 lg:grid lg:grid-cols-3">
                                    <div v-for="day in pkg.duration_days" :key="day" class="flex flex-col gap-6">
                                        <!-- Day header -->
                                        <div class="mt-6 w-fit rounded-xl bg-[var(--color-skyblue)] px-6 py-1 text-white">
                                            {{ $t('packageDetails.dayN', { n: day }) }}
                                        </div>

                                        <!-- Activities -->
                                        <div
                                            v-for="(item, index) in pkg.itinerary_items.filter((i) => i.day === day)"
                                            :key="item.id || index"
                                            class="flex gap-6"
                                        >
                                            <!-- icon + line -->
                                            <div class="relative flex w-6 shrink-0 flex-col items-center">
                                                <!-- icon -->
                                                <img
                                                    :src="iconUrl(item.icon)"
                                                    class="z-10 w-6"
                                                    style="
                                                        filter: invert(61%) sepia(54%) saturate(2310%) hue-rotate(167deg) brightness(101%)
                                                            contrast(100%);
                                                    "
                                                />

                                                <!-- line (AUTO height) -->
                                                <div
                                                    v-if="index < pkg.itinerary_items.filter((i) => i.day === day).length - 1"
                                                    class="mt-2 w-px flex-1 bg-slate-400 py-4"
                                                ></div>
                                            </div>

                                            <!-- content -->
                                            <div class="flex flex-col">
                                                <p class="font-medium">{{ item.time }}</p>
                                                <p class="text-sm text-slate-700">{{ item.activity }}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="flex flex-col gap-4 pl-6">
                                    <div v-for="(item, index) in pkg.itinerary_items" :key="item.id || index" class="flex gap-6">
                                        <!-- icon + line -->
                                        <div class="relative flex w-6 shrink-0 flex-col items-center">
                                            <!-- icon -->
                                            <img
                                                :src="iconUrl(item.icon)"
                                                class="z-10 w-6"
                                                style="
                                                    filter: invert(61%) sepia(54%) saturate(2310%) hue-rotate(167deg) brightness(101%) contrast(100%);
                                                "
                                            />

                                            <!-- line (AUTO height) -->
                                            <div
                                                v-if="index < pkg.itinerary_items.filter((i) => i.day === day).length - 1"
                                                class="w-px flex-1 bg-slate-400 py-4"
                                            ></div>
                                        </div>

                                        <!-- content -->
                                        <div class="flex flex-col">
                                            <p class="font-medium">{{ item.time }}</p>
                                            <p class="text-sm text-slate-700">{{ item.activity }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Accordion -->
                        <div class="my-6 md:my-8">
                            <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                                <!-- <div class="font-semibold text-slate-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div> -->
                                <div>
                                    <div
                                        v-for="(item, idx) in accordionItems"
                                        :key="item.title"
                                        class="mb-2 border-b border-gray-300 last:border-b-0"
                                    >
                                        <button
                                            @click="openAccordion = openAccordion === idx ? null : idx"
                                            class="flex w-full items-center justify-between py-2 text-left focus:outline-none md:py-3"
                                        >
                                            <span class="flex items-center justify-center text-sm font-medium text-gray-800 md:text-base">
                                                <div class="mx-3" v-html="item.icon"></div>
                                                {{ $t('packageDetails.accordion.' + item.key) }}
                                            </span>
                                            <svg
                                                :class="[
                                                    openAccordion === idx ? 'rotate-180' : '',
                                                    'h-4 w-4 text-slate-400 transition-transform md:h-5 md:w-5',
                                                ]"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div v-if="openAccordion === idx" class="pb-3 text-xs text-slate-600 md:text-sm">
                                            <div v-if="item.title === 'Pick-up & Meet-up Instructions'" v-html="pkg.pickup_meetup_instructions"></div>
                                            <div v-else-if="item.title === 'Know before booking'" v-html="pkg.know_before_booking"></div>
                                            <div v-else-if="item.title === 'Use Guide'" v-html="pkg.use_guide"></div>
                                            <div v-else-if="item.title === 'Terms and Conditions'" v-html="pkg.terms_conditions"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Comment Section -->
                        <div class="my-6 md:my-8">
                            <div class="rounded-lg bg-white p-4 shadow md:rounded-xl">
                                <h3 class="mb-3 text-base font-semibold text-slate-900 md:text-lg">
                                    {{ $t('comments.titleCount', { count: comments.length }) }}
                                </h3>

                                <!-- Add Comment Form -->
                                <div class="mb-4 flex gap-3">
                                    <input
                                        v-model="commentInput"
                                        @keyup.enter="addComment"
                                        type="text"
                                        :placeholder="$t('comments.placeholder')"
                                        class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                        :disabled="isCommenting"
                                    />
                                    <button
                                        @click="addComment"
                                        :disabled="!commentInput?.trim() || isCommenting"
                                        class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
                                    >
                                        {{ isCommenting ? $t('comments.posting') : $t('comments.post') }}
                                    </button>
                                </div>

                                <!-- Comments List -->
                                <div v-if="loadingComments" class="flex items-center justify-center py-4">
                                    <div class="text-sm text-slate-500">{{ $t('comments.loading') }}</div>
                                </div>
                                <div v-else-if="comments.length === 0" class="py-4 text-center text-sm text-slate-500">
                                    {{ $t('comments.empty') }}
                                </div>
                                <div v-else class="space-y-3">
                                    <div v-for="comment in comments" :key="comment.id" class="rounded-lg border border-slate-100 bg-gray-50 p-3">
                                        <div class="mb-2 flex items-center gap-2">
                                            <div
                                                class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-semibold text-white"
                                            >
                                                {{ comment.user?.name?.charAt(0)?.toUpperCase() || 'U' }}
                                            </div>
                                            <div class="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                                                <div>
                                                    <div class="text-sm font-medium text-slate-900">
                                                        {{ comment.user?.name || $t('comments.anonymous') }}
                                                    </div>
                                                    <div class="text-xs text-slate-500">
                                                        {{ formatDate(comment.created_at) }}
                                                    </div>
                                                </div>
                                                <div class="relative ml-auto">
                                                    <button
                                                        @click="openCommentId = openCommentId === comment.id ? null : comment.id"
                                                        :aria-label="$t('comments.options')"
                                                        class="mx-1 mb-5"
                                                    >
                                                        <svg width="3" height="13" viewBox="0 0 12 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path
                                                                fill-rule="evenodd"
                                                                clip-rule="evenodd"
                                                                d="M6 0C7.18669 0 8.34674 0.343157 9.33344 0.986046C10.3201 1.62893 11.0892 2.54268 11.5433 3.61177C11.9974 4.68085 12.1162 5.85724 11.8847 6.99218C11.6532 8.12711 11.0818 9.16961 10.2426 9.98785C9.40353 10.8061 8.33443 11.3633 7.17055 11.5891C6.00666 11.8148 4.80026 11.699 3.7039 11.2561C2.60755 10.8133 1.67049 10.0634 1.0112 9.10126C0.351911 8.13911 0 7.00791 0 5.85075C0 4.29903 0.632136 2.81087 1.75735 1.71364C2.88257 0.616412 4.4087 0 6 0ZM6 18.2836C7.18669 18.2836 8.34674 18.6267 9.33344 19.2696C10.3201 19.9125 11.0892 20.8263 11.5433 21.8953C11.9974 22.9644 12.1162 24.1408 11.8847 25.2758C11.6532 26.4107 11.0818 27.4532 10.2426 28.2714C9.40353 29.0897 8.33443 29.6469 7.17055 29.8726C6.00666 30.0984 4.80026 29.9826 3.7039 29.5397C2.60755 29.0969 1.67049 28.347 1.0112 27.3848C0.351911 26.4227 0 25.2915 0 24.1343C0 22.5826 0.632136 21.0944 1.75735 19.9972C2.88257 18.9 4.4087 18.2836 6 18.2836ZM6 37.2985C7.18669 37.2985 8.34674 37.6417 9.33344 38.2846C10.3201 38.9274 11.0892 39.8412 11.5433 40.9103C11.9974 41.9794 12.1162 43.1558 11.8847 44.2907C11.6532 45.4256 11.0818 46.4681 10.2426 47.2864C9.40353 48.1046 8.33443 48.6618 7.17055 48.8876C6.00666 49.1133 4.80026 48.9975 3.7039 48.5546C2.60755 48.1118 1.67049 47.3619 1.0112 46.3998C0.351911 45.4376 0 44.3064 0 43.1493C0 41.5975 0.632136 40.1094 1.75735 39.0121C2.88257 37.9149 4.4087 37.2985 6 37.2985Z"
                                                                fill="black"
                                                            />
                                                        </svg>
                                                    </button>
                                                    <div
                                                        v-if="openCommentId === comment.id"
                                                        class="absolute right-0 z-10 w-32 rounded-2xl border bg-white p-2 shadow-lg"
                                                    >
                                                        <div
                                                            v-for="opt in commentOptions"
                                                            :key="opt.value"
                                                            class="cursor-pointer rounded-xl px-3 py-2 text-sm hover:bg-gray-100"
                                                            @click="commentActions(opt.value, comment.id)"
                                                        >
                                                            {{ opt.label }}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-if="isEditingComment && editCommentId === comment.id" class="flex gap-3">
                                            <input
                                                v-model="commentEditInput"
                                                @keyup.enter="editComment"
                                                type="text"
                                                :placeholder="$t('comments.placeholder')"
                                                class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                                :disabled="isCommenting"
                                            />
                                            <button
                                                @click="editComment"
                                                :disabled="!commentEditInput?.trim() || isCommenting"
                                                class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
                                            >
                                                {{ isCommenting ? $t('comments.editing') : $t('comments.edit') }}
                                            </button>
                                        </div>
                                        <div v-else class="text-sm text-slate-700">
                                            {{ comment.content }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Here's what's ahead -->
                        <div class="my-6 md:my-8">
                            <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                                <div class="mb-3 flex items-center text-base font-semibold text-slate-900 md:mb-4 md:text-lg">
                                    <span class="mr-3">
                                        <svg width="25" height="25" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_663_432)">
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M44 64H20C14.6957 64 9.60859 61.8928 5.85786 58.1421C2.10714 54.3914 0 49.3043 0 44V20C0 14.6957 2.10714 9.60864 5.85786 5.85791C9.60859 2.10718 14.6957 0 20 0H44C49.3043 0 54.3914 2.10718 58.1421 5.85791C61.8929 9.60864 64 14.6957 64 20V44C64 49.3043 61.8929 54.3914 58.1421 58.1421C54.3914 61.8928 49.3043 64 44 64ZM42 5H22C17.4913 5 13.1673 6.79089 9.97918 9.979C6.79106 13.1671 5 17.4913 5 22V42C4.99979 44.9424 5.7663 47.8342 7.224 50.3901C11.086 47.4201 17.586 43 22 43C28.63 43 28.83 47 33 47C37.17 47 40.328 42.67 44 39C47.672 35.33 51 32 54 32C55.642 32 57.579 33.5001 59 34.8501V22C59 17.4913 57.2089 13.1671 54.0208 9.979C50.8327 6.79089 46.5087 5 42 5ZM22.5 27C21.0166 27 19.5666 26.5599 18.3332 25.7358C17.0999 24.9117 16.1386 23.7406 15.5709 22.3701C15.0032 20.9997 14.8547 19.4915 15.1441 18.0366C15.4335 16.5818 16.1478 15.2457 17.1967 14.1968C18.2456 13.1479 19.582 12.4334 21.0368 12.144C22.4917 11.8547 23.9997 12.0031 25.3701 12.5708C26.7406 13.1385 27.9119 14.0996 28.736 15.333C29.5601 16.5664 30 18.0166 30 19.5C30 21.4891 29.2098 23.3967 27.8033 24.8032C26.3968 26.2097 24.4891 27 22.5 27Z"
                                                    fill="#2eb9f2"
                                                />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_663_432">
                                                    <rect width="64" height="64" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </span>
                                    <span>{{ $t('packageDetails.whatsAhead') }}</span>
                                </div>
                                <div v-if="previewImages.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                                    <div
                                        v-for="(img, idx) in previewImages"
                                        :key="idx"
                                        class="aspect-[4/3] overflow-hidden rounded-lg border-gray-300 bg-gray-100"
                                    >
                                        <img
                                            :src="getImageUrl(img)"
                                            :alt="$t('packageDetails.previewAlt')"
                                            class="h-full w-full object-cover"
                                            @error="onImageError($event)"
                                        />
                                    </div>
                                </div>
                                <div v-else class="text-sm text-slate-400 md:text-base">{{ $t('packageDetails.noPreviewImages') }}</div>
                            </div>
                        </div>
                        <!-- Reviews (hidden as requested) -->
                        <!-- <div class="my-6 md:my-8"> ... </div> -->
                        <!-- Recommendations -->
                        <div v-if="recommendations.length" class="mt-8 rounded-2xl border bg-white p-4 md:mt-10">
                            <div class="m-3 flex items-center gap-3">
                                <h2>
                                    <svg width="25" height="25" viewBox="0 0 65 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            fill-rule="evenodd"
                                            clip-rule="evenodd"
                                            d="M61.4622 30.0819H55.7402C54.9623 30.0905 54.2128 29.7898 53.6565 29.246C53.1002 28.7022 52.7825 27.9594 52.7732 27.1815V26.0819C52.7783 25.2935 53.0915 24.538 53.6459 23.9774C54.2003 23.4169 54.9519 23.0958 55.7402 23.0819H61.4622C62.2505 23.0958 63.0021 23.4169 63.5565 23.9774C64.1109 24.538 64.4241 25.2935 64.4292 26.0819V27.1815C64.42 27.9594 64.1023 28.7022 63.546 29.246C62.9896 29.7898 62.2401 30.0905 61.4622 30.0819ZM59.4292 16.2821L54.6752 19.4823C54.0183 19.9051 53.2235 20.0572 52.4566 19.9081C51.6897 19.7591 51.01 19.3196 50.5592 18.6815L49.9692 17.7821C49.7512 17.4603 49.5991 17.0987 49.5219 16.7177C49.4447 16.3367 49.4438 15.9437 49.5193 15.5624C49.5949 15.1811 49.7453 14.8188 49.9619 14.496C50.1785 14.1732 50.457 13.896 50.7812 13.6815L55.5352 10.4823C55.8569 10.2613 56.2194 10.1057 56.6015 10.0263C56.9837 9.94683 57.3778 9.94497 57.7609 10.0194C58.144 10.0939 58.5085 10.244 58.833 10.4608C59.1576 10.6776 59.4357 10.9567 59.6512 11.2821L60.2412 12.1815C60.4572 12.5041 60.6075 12.8664 60.6835 13.247C60.7596 13.6276 60.7599 14.0196 60.6845 14.4003C60.6091 14.781 60.4595 15.1428 60.2441 15.4657C60.0287 15.7886 59.7518 16.0663 59.4292 16.2821ZM48.2352 9.98233C47.7831 10.6199 47.1028 11.058 46.3355 11.2069C45.5682 11.3559 44.7731 11.2042 44.1152 10.7821L43.2382 10.1815C42.9167 9.96459 42.6411 9.6868 42.4273 9.36318C42.2135 9.03957 42.0656 8.67665 41.9921 8.2958C41.9186 7.91495 41.921 7.52339 41.9991 7.14346C42.0772 6.76353 42.2295 6.40293 42.4472 6.08194L45.6582 1.28213C46.1103 0.644291 46.7909 0.204561 47.5584 0.0555681C48.3259 -0.0934247 49.1213 0.0599784 49.7792 0.482326L50.6562 1.08194C50.9777 1.29889 51.2533 1.57668 51.4671 1.90029C51.681 2.22391 51.8289 2.58683 51.9023 2.96768C51.9758 3.34853 51.9734 3.74009 51.8953 4.12002C51.8172 4.49995 51.665 4.86055 51.4472 5.18154L48.2352 9.98233ZM47.7812 39.1815C45.9692 39.5815 41.2972 40.4819 35.8422 41.5819C35.4492 45.6819 33.3612 56.4823 22.2632 56.4823C14.9172 56.4823 10.9952 51.4817 8.93622 46.8817C7.00622 47.1817 3.38322 47.0821 1.30222 43.7821C-1.62778 38.9821 1.30222 35.5819 1.30222 35.5819L26.8192 7.28213C26.8192 7.28213 30.9842 3.08213 34.1102 7.28213L49.6032 32.7821C49.6032 32.7821 53.4292 37.9815 47.7792 39.1815H47.7812ZM15.0172 45.6815C15.2832 46.6815 16.9932 52.0823 22.2642 51.9823C28.8792 51.6823 30.7312 46.8819 31.0432 42.5819C25.1602 43.7819 19.0802 44.9815 15.0152 45.6815H15.0172Z"
                                            fill="#2eb9f2"
                                        />
                                    </svg>
                                </h2>
                                <h2 class="text-base font-bold text-slate-900 md:text-lg">{{ $t('packageDetails.dontMiss') }}</h2>
                            </div>

                            <div class="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                                <Link
                                    v-for="rec in recommendations"
                                    :key="rec.id"
                                    :href="route('packages.show', rec.id)"
                                    class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm hover:shadow-md md:gap-4 md:rounded-xl"
                                >
                                    <img
                                        :src="getRecommendationImage(rec)"
                                        :alt="rec.title"
                                        class="h-12 w-12 flex-shrink-0 rounded-lg object-cover md:h-16 md:w-16"
                                        @error="onImageError($event)"
                                    />
                                    <div class="min-w-0 flex-1">
                                        <div class="truncate text-sm font-semibold text-slate-900 md:text-base">{{ rec.title }}</div>
                                        <div class="mt-1 flex items-center gap-2 text-xs text-slate-500 md:text-sm">
                                            <svg v-if="Number(rec.average_rating) > 0" class="h-3 w-3 text-yellow-400 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                                />
                                            </svg>
                                            <template v-if="Number(rec.average_rating) > 0">
                                                <span>{{ rec.average_rating }}</span>
                                                <span class="text-slate-400">|</span>
                                            </template>
                                            <!-- Set rec as price_per_person -->
                                            <span>{{ rec.formatted_price }}</span>
                                            <span class="text-xs text-slate-400">{{ $t('common.perPerson') }}</span>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
                <AppFooter />
        </div>
    </div>
</template>

<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { t } from '@/utils/i18n';
import { limitSeoTitle } from '@/utils/seo';
import { Head, Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
import Card from '@/components/ui/card/Card.vue';

const props = defineProps<{ id: string; fallback?: any }>();
// Seed from the server-fetched item (Inertia `fallback` prop) so SEO tags
// render during SSR. The client still refreshes this in onMounted.
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');

const SITE_URL = 'https://qa.book.visitcamsur.com';

const seoTitle = computed(() => {
    let title: string;
    const name = pkg.value?.title || pkg.value?.name;
    if (name) {
        title = pkg.value?.location
            ? t('meta.packageDetails.titleWithLocation', { name, location: pkg.value.location })
            : t('meta.packageDetails.titleNamed', { name });
    } else {
        title = t('meta.packageDetails.title');
    }
    return limitSeoTitle(title);
});

const seoDescription = computed(() => {
    const summary = pkg.value?.summary || pkg.value?.description;
    if (summary) {
        const text = String(summary).replace(/\s+/g, ' ').trim();
        return text.length > 160 ? text.substring(0, 157) + '...' : text;
    }
    return t('meta.packageDetails.description');
});

const seoImage = computed(() => {
    const first =
        pkg.value?.featured_image?.full_url || pkg.value?.featured_image?.url || pkg.value?.images?.[0]?.full_url || pkg.value?.images?.[0]?.url;
    if (first) {
        return first.startsWith('http') ? first : `https://admin.visitcamsur.com${first}`;
    }
    return `${SITE_URL}/images/Website%20Home%20copy.jpg`;
});

const canonicalUrl = computed(() => `${SITE_URL}/packages/${props.id}`);

const productStructuredData = computed(() => {
    if (!pkg.value) return '';

    const data: Record<string, any> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: pkg.value.title || pkg.value.name,
        description: seoDescription.value,
        image: seoImage.value,
        url: canonicalUrl.value,
        brand: {
            '@type': 'Brand',
            name: 'VisitCamSur',
        },
    };

    if (pkg.value.location) {
        data.areaServed = {
            '@type': 'Place',
            name: pkg.value.location,
        };
    }

    const price = pkg.value.price_per_person ?? pkg.value.amount_per_pax;
    if (price) {
        data.offers = {
            '@type': 'Offer',
            priceCurrency: 'PHP',
            price: String(price),
            availability: 'https://schema.org/InStock',
            url: canonicalUrl.value,
        };
    }

    const rating = pkg.value.average_rating ?? pkg.value.rating;
    const reviewCount = pkg.value.total_reviews;
    if (rating && reviewCount) {
        data.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: String(rating),
            reviewCount: String(reviewCount),
        };
    }

    return JSON.stringify(data);
});
const showFullDescription = ref(false);
const isImageModalOpen = ref(false);
const imageModal = ref<HTMLElement | null>(null);
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;
let intervalId: number | null | undefined = null;
// Cart functionality
const { addToCart, getCartItems } = useCart();
const { showSuccess } = useToast();

const currentIndex = ref(0);

// Check if package is already in cart
const isInCart = computed(() => {
    const cartItems = getCartItems.value;
    return cartItems.some((item) => item.id === pkg.value?.id?.toString());
});

// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
// const todayStr = new Date().toISOString().slice(0, 10);
// const tomorrowStr = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const dayAfterTomorrowStr = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

// onMounted(() => {

// });

const user = ref(null);
const isLoadingUser = ref(true);

// Like functionality state
const likedPackages = ref<Set<number>>(new Set());
const likingPackages = ref<Set<number>>(new Set());

// Comment functionality state
type commentValue = 'edit' | 'delete';
const commentOptions: { value: commentValue; label: string }[] = [
    { value: 'edit', label: 'Edit' },
    { value: 'delete', label: 'Delete' },
];
const comments = ref<any[]>([]);
const isCommentOpen = ref(false);
const openCommentId = ref<number | null>(null);
const editCommentId = ref<number | null>(null);
const commentInput = ref<string>('');
const commentEditInput = ref<string>('');
const isCommenting = ref<boolean>(false);
const isEditingComment = ref<boolean | number>(false);
const loadingComments = ref<boolean>(false);
const maxDays = ref<number | null>(null);
// Share functionality state
const sharingPackages = ref<Set<number>>(new Set());

const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        isLoadingUser.value = false;
        return;
    }

    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    try {
        const res = await axios.get(`${API_BASE}/user`);
        user.value = res.data;
        console.log(user.value);

        // Fetch user's liked packages after successful login
        await fetchUserLikedPackages();
    } catch (err) {
        console.error('Invalid token or expired', err);
        // logout();
    } finally {
        isLoadingUser.value = false;
    }
};

function getImageUrl(img: any) {
    if (!img) return '/images/logo_blue.png';
    if (img.full_url) return img.full_url;
    if (img.url) return img.url;
    return '/images/logo_blue.png';
}

function onImageError(event: Event) {
    const t = event.target as HTMLImageElement;
    if (t) t.src = '/images/logo_blue.png';
}

function getRecommendationImage(rec: any) {
    if (rec.images && rec.images.length && rec.images[0].url) return rec.images[0].url;
    return '/images/logo_blue.png';
}
function getRecLowestPrice(pricingTiers: string | null | undefined) {
    if (!pricingTiers) return 0;
    try {
        const tiers = JSON.parse(pricingTiers);
        if (Array.isArray(tiers) && tiers.length > 0) {
            return Math.min(...tiers.map((t: any) => t.price));
        }
    } catch {}
    return 0;
}

const shortDescription = computed(() => {
    if (!pkg.value?.description) return '';
    return pkg.value.description.length > 180 ? pkg.value.description.slice(0, 180) + '...' : pkg.value.description;
});
const isDescriptionLong = computed(() => {
    return !!pkg.value?.description && pkg.value.description.length > 180;
});

const breadcrumbItems = computed(() => [
    { title: 'Home', href: '/' },
    { title: t('nav.tourPackages'), href: route('tour-package') },
    { title: pkg.value?.activity === 'Rides' ? 'Riders' : pkg.value?.activity || 'Adventure', href: '#' },
    { title: pkg.value?.title || t('packageDetails.title'), href: '#' },
]);

async function fetchRecommendations() {
    try {
        const res = await fetch(`${API_BASE}/tour-packages`, { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const data = await res.json();
        let recs = Array.isArray(data.data) ? data.data : data;
        recs = recs.filter((p: any) => p.id !== pkg.value?.id).slice(0, 5);
        recommendations.value = recs;
    } catch {}
}

// Accordion state and items
const openAccordion = ref<number | null>(null);
// const accordionItems = [ ...old items... ];
const accordionItems = [
    {
        icon: '<svg width="25" height="25" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M45.6707 60.8945C41.1617 65.6945 34.9537 77.5341 34.9537 77.5341C34.7038 78.1167 34.2898 78.6142 33.7624 78.9658C33.2349 79.3173 32.6165 79.5077 31.9827 79.5141C31.341 79.5442 30.7066 79.3684 30.172 79.0122C29.6375 78.6559 29.2309 78.1379 29.0117 77.5341C23.8927 67.8341 18.8677 62.2843 16.5227 59.9843C10.2386 56.514 5.30462 51.0307 2.51459 44.4165C-0.275437 37.8022 -0.759305 30.4416 1.14084 23.519C3.04098 16.5964 7.21465 10.5141 12.9903 6.25094C18.766 1.98782 25.808 -0.208423 32.9831 0.0155851C40.1582 0.239593 47.0494 2.8707 52.548 7.4858C58.0465 12.1009 61.8326 18.4318 63.2972 25.4594C64.7619 32.4871 63.8198 39.8031 60.6226 46.2304C57.4254 52.6578 52.159 57.8229 45.6707 60.8945ZM31.9827 15.1445C28.6533 15.1447 25.3987 16.1317 22.6304 17.9814C19.8622 19.8312 17.7045 22.4602 16.4303 25.5361C15.1562 28.612 14.8226 31.9967 15.4719 35.2622C16.1212 38.5276 17.7242 41.5273 20.0781 43.8818C22.4321 46.2363 25.4313 47.8401 28.6966 48.4902C31.9619 49.1403 35.3467 48.8076 38.4229 47.5341C41.4991 46.2607 44.1287 44.1037 45.9791 41.3359C47.8295 38.5681 48.8177 35.3137 48.8187 31.9843C48.8189 29.7731 48.3837 27.5835 47.5377 25.5405C46.6918 23.4975 45.4517 21.6413 43.8883 20.0776C42.325 18.5139 40.4689 17.2731 38.4261 16.4267C36.3834 15.5803 34.1939 15.1448 31.9827 15.1445Z" fill="#2eb9f2"/></svg>',
        key: 'pickup',
        title: 'Pick-up & Meet-up Instructions',
        content: '',
    },
    {
        icon: '<svg width="25" height="25" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M32.141 -0.0200195C38.4976 -0.0198218 44.7115 1.86526 49.9968 5.39697C55.282 8.92868 59.4013 13.9485 61.8338 19.8213C64.2662 25.6941 64.9026 32.1566 63.6623 38.3911C62.4221 44.6256 59.361 50.3519 54.8661 54.8467C50.3712 59.3414 44.6444 62.4025 38.4098 63.6426C32.1753 64.8826 25.7131 64.2461 19.8403 61.8135C13.9676 59.3808 8.94804 55.2614 5.4165 49.9761C1.88495 44.6907 3.07712e-09 38.4768 0 32.1201C0.000265211 23.596 3.38666 15.4209 9.41423 9.39355C15.4418 3.36616 23.6168 -0.0200195 32.141 -0.0200195ZM39 17.5601L37.96 32.6602C37.821 34.6802 35.831 36.25 33.51 36.25H30.486C28.165 36.25 26.175 34.6802 26.036 32.6602L25 17.5601C24.9451 16.8645 25.0351 16.1653 25.2643 15.5063C25.4935 14.8474 25.857 14.2432 26.3317 13.7319C26.8065 13.2206 27.3821 12.813 28.0223 12.5356C28.6625 12.2582 29.3533 12.1168 30.051 12.1201H33.951C34.6485 12.1171 35.3391 12.2591 35.9791 12.5366C36.619 12.8141 37.1944 13.2212 37.669 13.7324C38.1435 14.2437 38.5068 14.848 38.7359 15.5068C38.965 16.1657 39.0549 16.8647 39 17.5601ZM32.176 41.2803C33.2469 41.2817 34.2933 41.6002 35.183 42.1963C36.0727 42.7924 36.7657 43.639 37.1743 44.6289C37.5829 45.6188 37.6889 46.7077 37.4787 47.7578C37.2686 48.8079 36.7518 49.7719 35.9937 50.5283C35.2357 51.2847 34.2703 51.7995 33.2198 52.0073C32.1692 52.2151 31.0807 52.1066 30.0917 51.6958C29.1027 51.285 28.2578 50.5902 27.6637 49.6992C27.0696 48.8082 26.753 47.7608 26.754 46.6899C26.7545 45.9789 26.8951 45.2749 27.1677 44.6182C27.4404 43.9614 27.8397 43.3652 28.3429 42.8628C28.8461 42.3604 29.4434 41.962 30.1005 41.6904C30.7577 41.4189 31.4619 41.2796 32.173 41.2803H32.176Z" fill="#2eb9f2"/></svg>',
        key: 'knowBefore',
        title: 'Know before booking',
        content: 'Please ensure you have read and understood all requirements, restrictions, and reccomendations before making your booking.',
    },
    {
        icon: '<svg width="25" height="25" viewBox="0 0 64 71" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M58.918 69.02C58.2684 69.6461 57.4022 69.9972 56.5 70H13C13 70 0 72.08 0 61V15C0 11.0218 1.58035 7.2066 4.3934 4.39355C7.20644 1.58051 11.0218 0 15 0H49C52.9782 0 56.7936 1.58051 59.6066 4.39355C62.4197 7.2066 64 11.0218 64 15V60.8901C64 65.5901 61.632 67.91 58.918 69.02ZM31.5 10C30.61 10 29.74 10.2638 28.9999 10.7583C28.2599 11.2528 27.6831 11.9556 27.3425 12.7778C27.0019 13.6001 26.9128 14.505 27.0865 15.3779C27.2601 16.2508 27.6887 17.0528 28.318 17.6821C28.9474 18.3115 29.7492 18.7399 30.6221 18.9136C31.495 19.0872 32.3998 18.9978 33.2221 18.6572C34.0443 18.3166 34.7472 17.74 35.2416 17C35.7361 16.26 36 15.39 36 14.5C36 13.3065 35.5259 12.1618 34.682 11.3179C33.8381 10.474 32.6935 10 31.5 10ZM36 29.5C36 28.3065 35.5259 27.1618 34.682 26.3179C33.8381 25.474 32.6935 25 31.5 25C30.3065 25 29.1619 25.474 28.318 26.3179C27.4741 27.1618 27 28.3065 27 29.5V42.5C27 43.6935 27.4741 44.8382 28.318 45.6821C29.1619 46.526 30.3065 47 31.5 47C32.6935 47 33.8381 46.526 34.682 45.6821C35.5259 44.8382 36 43.6935 36 42.5V29.5ZM57.058 53.6401C54.6538 55.183 51.8567 56.0021 49 56H15C14.3383 55.9957 13.6778 55.9457 13.023 55.8501L13 56C13 56 7 55.74 7 60C7 62.87 9.712 63.2299 11.49 63.1699C11.8161 63.0624 12.1567 63.0051 12.5 63H51V62.8799C51 62.8799 51.34 62.95 51.851 63H53.7C55.255 62.83 56.917 62.1301 57 59.8901C57.062 58.1501 57.069 55.9701 57.058 53.6401Z" fill="#2eb9f2"/></svg>',
        key: 'useGuide',
        title: 'Use Guide',
        content: 'Instructions on how to use your booking confirmation, what to bring, and how to prepare for your tour experience.',
    },
    {
        icon: '<svg width="25" height="25" viewBox="0 0 66 71" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15 0H51C54.9782 0 58.7936 1.58051 61.6066 4.39355C64.4197 7.2066 66 11.0218 66 15V56C66 59.9782 64.4197 63.7934 61.6066 66.6064C58.7936 69.4195 54.9782 71 51 71H15C11.0218 71 7.20644 69.4195 4.3934 66.6064C1.58035 63.7934 0 59.9782 0 56V15C0 11.0218 1.58035 7.2066 4.3934 4.39355C7.20644 1.58051 11.0218 0 15 0ZM47.5 39H19.5C18.5717 39 17.6815 38.6315 17.0251 37.9751C16.3687 37.3187 16 36.4283 16 35.5C16 34.5717 16.3687 33.6813 17.0251 33.0249C17.6815 32.3685 18.5717 32 19.5 32H47.5C48.4283 32 49.3185 32.3685 49.9749 33.0249C50.6313 33.6813 51 34.5717 51 35.5C51 36.4283 50.6313 37.3187 49.9749 37.9751C49.3185 38.6315 48.4283 39 47.5 39ZM36.5 22H19.5C18.5717 22 17.6815 21.6315 17.0251 20.9751C16.3687 20.3187 16 19.4283 16 18.5C16 17.5717 16.3687 16.6813 17.0251 16.0249C17.6815 15.3685 18.5717 15 19.5 15H36.5C37.4283 15 38.3185 15.3685 38.9749 16.0249C39.6313 16.6813 40 17.5717 40 18.5C40 19.4283 39.6313 20.3187 38.9749 20.9751C38.3185 21.6315 37.4283 22 36.5 22ZM19.5 48H47.5C48.4283 48 49.3185 48.3685 49.9749 49.0249C50.6313 49.6813 51 50.5717 51 51.5C51 52.4283 50.6313 53.3187 49.9749 53.9751C49.3185 54.6315 48.4283 55 47.5 55H19.5C18.5717 55 17.6815 54.6315 17.0251 53.9751C16.3687 53.3187 16 52.4283 16 51.5C16 50.5717 16.3687 49.6813 17.0251 49.0249C17.6815 48.3685 18.5717 48 19.5 48Z" fill="#2eb9f2"/></svg>',
        key: 'terms',
        title: 'Terms and Conditions',
        content: 'By booking this tour, you agree to our terms and conditions. Cancellation policy, refund policy, and other important terms apply.',
    },
];

// Preview images for 'Here's what's ahead'
const previewImages = computed(() => {
    if (pkg.value?.preview_images && pkg.value.preview_images.length) return pkg.value.preview_images;
    if (pkg.value?.images && pkg.value.images.length) return pkg.value.images;
    return [];
});

const iconUrl = (icon) => `https://admin.visitcamsur.com${icon}`;

const isLastItem = (day, item) => {
    const items = pkg.value.itinerary_items.filter((i) => i.day === day);
    return items[items.length - 1] === item;
};

const contentRefs = reactive({});
const lineHeights = reactive({});

const calculateLines = (day) => {
    const refs = contentRefs[day];
    if (!refs) return;

    refs.forEach((el, index) => {
        if (!el) return;
        lineHeights[`${day}-${index}`] = el.offsetHeight;
    });
};

onMounted(calculateLines);

// recalc if data changes
watch(
    () => pkg.value?.itinerary_items,
    async (items) => {
        if (!items?.length) return;

        await nextTick();

        pkg.value.duration_days.forEach((day) => {
            calculateLines(day);
        });
    },
    {
        deep: true,
        immediate: true,
        flush: 'post', // ⭐ THIS IS THE KEY
    },
);

function navigateToBooking() {
    router.visit(
        route('packages.book', {
            id: pkg.value?.id,
            booking_type: pkg.value?.booking_type || 'day_tour',
            bookable_type: 'TourPackage',
        }),
    );
}

onMounted(async () => {
    fetchUser();

    loading.value = true;
    error.value = '';
    // Try cache first
    const cache = localStorage.getItem(cacheKey);
    if (cache) {
        const parsed = JSON.parse(cache);
        if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            // 10 min
            pkg.value = parsed.data;
            loading.value = false;
            startImageCarousel();
            // Fetch fresh in background but don't overwrite current data
            fetchPackageDetails(false);
            return;
        }
    }
    await fetchPackageDetails(true);
});

function startImageCarousel() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }

    if (pkg.value?.images?.length > 1) {
        intervalId = window.setInterval(() => {
            if (!pkg.value?.images?.length || isImageModalOpen.value) return;
            currentIndex.value = (currentIndex.value + 1) % pkg.value.images.length;
        }, 10000);
    }
}

function openImageModal() {
    isImageModalOpen.value = true;
    nextTick(() => imageModal.value?.focus());
}

function closeImageModal() {
    isImageModalOpen.value = false;
}

function previousImage() {
    if (!pkg.value?.images?.length) return;
    currentIndex.value = (currentIndex.value - 1 + pkg.value.images.length) % pkg.value.images.length;
}

function nextImage() {
    if (!pkg.value?.images?.length) return;
    currentIndex.value = (currentIndex.value + 1) % pkg.value.images.length;
}

onBeforeUnmount(() => {
    if (intervalId) {
        clearInterval(intervalId);
    }
});

async function fetchPackageDetails(updateCache = true) {
    try {
        const res = await fetch(`${API_BASE}/tour-packages/${props.id}`, {
            headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch package details');
        const data = await res.json();
        // Only update pkg.value if we're not in background refresh mode
        if (updateCache) {
            pkg.value = data.data || data;
            currentIndex.value = 0;
            startImageCarousel();
        }
        console.log('package details', pkg.value);
        // Pricing tiers will be handled by the watcher
        await fetchRecommendations();

        // Fetch user's liked packages after loading package details
        await fetchUserLikedPackages();

        // Fetch comments for this package
        await fetchComments();

        // Save to cache
        if (updateCache) {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({
                    data: pkg.value,
                    timestamp: Date.now(),
                }),
            );
        }
    } catch (e: any) {
        // If fetch fails, use fallback if available
        // if (props.fallback) {
        //     pkg.value = props.fallback;
        // }
        error.value = t('errors.loadPackage');
    } finally {
        loading.value = false;
    }
}

function addToTripCart() {
    // Get the lowest price tier as default
    const tiers = Array.isArray(pkg.value?.pricing_tiers) ? pkg.value?.pricing_tiers : [];
    if (tiers.length === 0) {
        alert(t('packageDetails.noPricing'));
        return;
    }

    const lowestTier = [...tiers].sort((a: any, b: any) => (a.pax ?? 0) - (b.pax ?? 0))[0];

    const cartItem = {
        id: pkg.value?.id?.toString() || '',
        title: pkg.value?.title || pkg.value?.name || '',
        image: getImageUrl(pkg.value?.images?.[0]),
        price: lowestTier?.price || 0,
        pax: lowestTier?.pax || 1,
        // date: todayStr,
        // date: tomorrowStr,
        date: dayAfterTomorrowStr,
        adult: 0,
        child: 0,
        senior: 0,
        type: 'tour_package' as const,
    };

    addToCart(cartItem);
    showSuccess(t('cart.addedMessage', { title: pkg.value?.title || pkg.value?.name }), t('cart.addedTitle'));
}

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        // alert(t('errors.loginToLike'));
        // return;
        window.location.href = '/login';
    }

    likingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/likes/toggle`,
            {
                type: 'tour_package',
                id: packageId,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Refresh liked packages after toggle
        await fetchUserLikedPackages();
    } catch (error) {
        console.error('Failed to toggle like:', error);
    } finally {
        likingPackages.value.delete(packageId);
    }
}

function isLiked(packageId: number): boolean {
    return likedPackages.value.has(packageId);
}

async function fetchUserLikedPackages() {
    if (!user.value) return;

    try {
        const res = await axios.get(`${API_BASE}/likes`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        const liked = res.data?.data || [];
        likedPackages.value = new Set(liked.map((item: any) => item.id));
    } catch (error) {
        console.error('Failed to fetch liked packages:', error);
    }
}

async function fetchComments() {
    try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_BASE}/comments/tour_package/${props.id}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        comments.value = res.data?.data || [];
    } catch (error) {
        console.error('Failed to fetch comments:', error);
    }
}

async function addComment() {
    if (!commentInput.value?.trim()) return;

    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login';
        return;
    }

    isCommenting.value = true;
    try {
        const res = await axios.post(
            `${API_BASE}/comments`,
            { type: 'tour_package', id: props.id, content: commentInput.value },
            { headers: { Authorization: `Bearer ${token}` } },
        );
        comments.value.unshift(res.data?.data);
        commentInput.value = '';
    } catch (error) {
        console.error('Failed to add comment:', error);
    } finally {
        isCommenting.value = false;
    }
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

async function commentActions(action: commentValue, commentId: number) {
    if (action === 'delete') {
        await deleteComment(commentId);
    } else if (action === 'edit') {
        const comment = comments.value.find((c) => c.id === commentId);
        if (comment) {
            editCommentId.value = commentId;
            commentEditInput.value = comment.content;
            isEditingComment.value = true;
        }
    }
}

async function deleteComment(commentId: number) {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        await axios.delete(`${API_BASE}/comments/${commentId}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        comments.value = comments.value.filter((c) => c.id !== commentId);
    } catch (error) {
        console.error('Failed to delete comment:', error);
    }
}

async function editComment() {
    if (!commentEditInput.value?.trim() || !editCommentId.value) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    isCommenting.value = true;
    try {
        const res = await axios.put(
            `${API_BASE}/comments/${editCommentId.value}`,
            { content: commentEditInput.value },
            { headers: { Authorization: `Bearer ${token}` } },
        );
        const index = comments.value.findIndex((c) => c.id === editCommentId.value);
        if (index !== -1) {
            comments.value[index] = res.data?.data;
        }
        editCommentId.value = null;
        commentEditInput.value = '';
        isEditingComment.value = false;
    } catch (error) {
        console.error('Failed to edit comment:', error);
    } finally {
        isCommenting.value = false;
    }
}

async function incrementShare(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (sharingPackages.value.has(packageId)) return;

    sharingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/shares/toggle`,
            {
                type: 'tour_package',
                id: packageId,
            },
            {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            },
        );
    } catch (error) {
        console.error('Failed to increment share:', error);
    } finally {
        sharingPackages.value.delete(packageId);
    }
}
</script>
