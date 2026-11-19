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
            <SeoHead
                :key="props.id"
                :title="seoTitle"
                :description="seoDescription"
                :canonical="canonicalUrl"
                :image="shareImage"
                :json-ld="lodgingJsonLd"
            />
            <ToastContainer />
            <AppHeader :user="user" :isLoading="isLoadingUser" />
            <!-- <CategoryIcons /> -->
            <div v-if="loading" class="flex h-96 items-center justify-center">{{ $t('common.loading') }}</div>
            <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>

            <div v-else class="mx-auto max-w-6xl px-4 py-4 md:p-4">
                <!-- Breadcrumb -->
                <!-- Title -->




                <!-- ========================= -->
                <!-- MEDIA / PHOTOS / 360 TOUR -->
                <!-- ========================= -->

                <Card class="mb-5 h-full overflow-hidden">

                    <!-- View Toggle - Only shown when a 360 tour exists -->
                    <div
                        v-if="hasVirtualTour"
                        class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3"
                    >
                        <div>
                            <h2 class="text-sm font-semibold text-slate-900 md:text-base">
                                {{ showVirtualTour ? $t('accommodationDetails.virtualTour') : $t('accommodationDetails.photos') }}
                            </h2>

                            <p class="text-xs text-slate-500">
                                {{
                                    showVirtualTour
                                        ? 'Explore this accommodation in 360°'
                                        : $t('accommodationDetails.viewPhotos')
                                }}
                            </p>
                        </div>

                        <div class="flex rounded-lg bg-slate-100 p-1">

                            <button
                                type="button"
                                @click="showVirtualTour = false"
                                :class="[
                                    'rounded-md px-3 py-2 text-xs font-medium transition md:px-4 md:text-sm',
                                    !showVirtualTour
                                        ? 'bg-white text-slate-900 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700'
                                ]"
                            >
                                {{ $t('accommodationDetails.photos') }}
                            </button>

                            <button
                                type="button"
                                @click="showVirtualTour = true"
                                :class="[
                                    'rounded-md px-3 py-2 text-xs font-medium transition md:px-4 md:text-sm',
                                    showVirtualTour
                                        ? 'bg-[#2eb9f2] text-white shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700'
                                ]"
                            >
                                360° Tour
                            </button>

                        </div>
                    </div>

                    <!-- SELF-HOSTED 360 TOUR panellum -->
                    <div
                        v-if="hasVirtualTour && showVirtualTour"
                        class="relative w-full overflow-hidden bg-black"
                    >
                        <!-- Pannellum Viewer -->
                        <div
                            ref="panoramaViewerElement"
                            class="w-full"
                            style="height: min(70vh, 650px); min-height: 350px;"
                        ></div>

                        <!-- Panorama Scene Selector -->
                        <div
                            v-if="panoramicImages.length > 1"
                            class="flex flex-wrap items-center gap-2 bg-slate-950 px-4 py-3"
                        >
                            <button
                                v-for="(image, index) in panoramicImages"
                                :key="image.id || index"
                                type="button"
                                @click="selectPanoramaScene(index)"
                                class="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:border-sky-400 hover:bg-sky-500/20"
                            >
                                {{ image.caption || image.original_name || `View ${index + 1}` }}
                            </button>
                        </div>
                    </div>

                    <!-- NORMAL PHOTO GALLERY -->
                    <div
                        v-else
                        class="relative w-full overflow-hidden rounded-xl bg-white"
                        :class="
                            pkg.seasonal_tags?.some(tag => tag.slug === 'featured-event')
                                ? 'h-[500px] md:h-[650px]'
                                : 'h-[400px] md:h-[500px]'
                        "
                    >
                        <!-- Gallery Layout -->
                        <div
                            v-if="normalImages.length"
                            class="grid h-full grid-cols-1 grid-rows-[minmax(0,1fr)_100px] gap-2 md:grid-cols-[2fr_1fr] md:grid-rows-1"
                        >
                            <!-- Main Image -->
                            <div
                                class="group relative min-h-0 cursor-zoom-in overflow-hidden bg-white"
                                :class="normalImages.length === 1 ? 'md:col-span-2' : ''"
                                @click="openImageModal"
                            >
                                <img
                                    :src="
                                        normalImages[currentIndex]?.full_url ||
                                        normalImages[currentIndex]?.url ||
                                        '/images/logo_blue.png'
                                    "
                                    :alt="`${pkg.title} - Photo ${currentIndex + 1}`"
                                    class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                    @error="onImageError"
                                />

                                <!-- Image Counter -->
                                <div
                                    v-if="normalImages.length > 1"
                                    class="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm md:bottom-4 md:left-4"
                                >
                                    {{ currentIndex + 1 }} / {{ normalImages.length }} Photos
                                </div>
                            </div>

                            <!-- Secondary Images -->
                            <div
                                v-if="normalImages.length > 1"
                                class="flex min-h-0 min-w-0 flex-row gap-2 overflow-hidden md:flex-col"
                            >
                                <!-- Second Image -->
                                <button
                                    type="button"
                                    class="group relative min-h-0 min-w-0 flex-1 overflow-hidden bg-white"
                                    :aria-label="`View photo ${(currentIndex + 1) % normalImages.length + 1}`"
                                    @click="currentIndex = (currentIndex + 1) % normalImages.length"
                                >
                                    <img
                                        :src="
                                            normalImages[(currentIndex + 1) % normalImages.length]?.full_url ||
                                            normalImages[(currentIndex + 1) % normalImages.length]?.url ||
                                            '/images/logo_blue.png'
                                        "
                                        :alt="`${pkg.title} - Additional photo`"
                                        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        @error="onImageError"
                                    />

                                    <div
                                        class="absolute inset-0 bg-black/0 transition group-hover:bg-black/10"
                                    ></div>
                                </button>

                                <!-- Third Image -->
                                <button
                                    v-if="normalImages.length > 2"
                                    type="button"
                                    class="group relative min-h-0 min-w-0 flex-1 overflow-hidden bg-white"
                                    :aria-label="`View photo ${(currentIndex + 2) % normalImages.length + 1}`"
                                    @click="currentIndex = (currentIndex + 2) % normalImages.length"
                                >
                                    <img
                                        :src="
                                            normalImages[(currentIndex + 2) % normalImages.length]?.full_url ||
                                            normalImages[(currentIndex + 2) % normalImages.length]?.url ||
                                            '/images/logo_blue.png'
                                        "
                                        :alt="`${pkg.title} - Additional photo`"
                                        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        @error="onImageError"
                                    />

                                    <!-- More Photos Overlay -->
                                    <div
                                        v-if="normalImages.length > 3"
                                        class="absolute inset-0 flex items-center justify-center bg-black/45 text-sm font-semibold text-white transition group-hover:bg-black/55"
                                    >
                                        +{{ normalImages.length - 3 }} more photos
                                    </div>
                                </button>
                            </div>
                        </div>

                        <!-- Fallback -->
                        <div
                            v-else
                            class="flex h-full w-full items-center justify-center bg-white"
                        >
                            <img
                                src="/images/logo_blue.png"
                                :alt="pkg.title"
                                class="max-h-full max-w-full object-contain"
                                @error="onImageError"
                            />
                        </div>
                    </div>

                    <!-- IMAGE MODAL -->
                    <div
                        v-if="isImageModalOpen && normalImages.length"
                        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Package photo gallery"
                        tabindex="-1"
                        @click.self="closeImageModal"
                        @keydown.esc="closeImageModal"
                    >
                        <!-- Close Button -->
                        <button
                            type="button"
                            class="absolute right-4 top-4 z-10 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/20"
                            aria-label="Close image viewer"
                            @click="closeImageModal"
                        >
                            &times;
                        </button>

                        <!-- Previous Image -->
                        <button
                            v-if="normalImages.length > 1"
                            type="button"
                            class="absolute left-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 md:left-6"
                            aria-label="Previous image"
                            @click="previousModalImage"
                        >
                            &#8249;
                        </button>

                        <!-- Enlarged Image -->
                        <img
                            :src="
                                normalImages[currentIndex]?.full_url ||
                                normalImages[currentIndex]?.url ||
                                '/images/logo_blue.png'
                            "
                            :alt="`${pkg.title} - Photo ${currentIndex + 1}`"
                            class="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
                            @error="onImageError"
                        />

                        <!-- Next Image -->
                        <button
                            v-if="normalImages.length > 1"
                            type="button"
                            class="absolute right-3 z-10 rounded-full bg-white/10 px-4 py-3 text-2xl text-white hover:bg-white/20 md:right-6"
                            aria-label="Next image"
                            @click="nextModalImage"
                        >
                            &#8250;
                        </button>

                        <!-- Modal Image Counter -->
                        <div
                            v-if="normalImages.length > 1"
                            class="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm"
                        >
                            {{ currentIndex + 1 }} / {{ normalImages.length }}
                        </div>
                    </div>


                </Card>
                <div
                    v-if="groupedPackages.length > 1"
                    class="mt-6 md:mt-8"
                >
                    <div class="mb-5 md:mb-6">
                        <p class="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-500">
                            {{ $t('accommodationDetails.collection') }}
                        </p>

                        <h2 class="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                            {{ pkg.package_group }}
                        </h2>

                        <p class="mt-1.5 text-sm text-slate-500 md:text-base">
                            {{ $t('accommodationDetails.collectionHint') }}
                        </p>
                    </div>

                    <div
                        v-if="loadingGroupedPackages"
                        class="flex items-center justify-center rounded-xl border border-gray-200 bg-white p-6"
                    >
                        <span class="text-sm text-gray-500">
                            {{ $t('accommodationDetails.loadingPackages') }}
                        </span>
                    </div>

                    <div
                        v-else
                        class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        <button
                            v-for="packageItem in groupedPackages"
                            :key="packageItem.id"
                            type="button"
                            :disabled="loadingSelectedPackage"
                            @click="selectPackage(packageItem)"
                            class="group min-w-[190px] snap-start rounded-xl border bg-white p-4 text-left transition-all duration-200 disabled:cursor-wait disabled:opacity-60 md:min-w-0"
                            :class="
                                packageItem.id === pkg?.id
                                    ? 'border-2 border-[#2eb9f2] bg-sky-50/70 shadow-sm'
                                    : 'border-slate-200 hover:border-sky-200 hover:bg-sky-50/30 hover:shadow-sm'
                            "
                        >
                            <div class="flex items-start justify-between gap-3">
                                <div class="min-w-0">
                                    <p class="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-sky-500">
                                        {{ packageItem.room_type }}
                                    </p>

                                    <p class="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 md:text-base">
                                        {{ packageItem.title }}
                                    </p>
                                </div>

                                <div
                                    v-if="packageItem.id === pkg?.id"
                                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-skyblue)] text-xs text-white"
                                    :aria-label="$t('accommodationDetails.selectedPackage')"
                                >
                                    ✓
                                </div>
                            </div>

                            <div class="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                                <span class="text-xs text-slate-500">
                                    {{ $t('accommodationDetails.upToGuests', { count: packageItem.number_of_pax }) }}
                                </span>

                                <span class="text-xs text-slate-500">
                                    {{ packageItem.duration_text }}
                                </span>
                            </div>

                            <div class="mt-4 border-t border-slate-100 pt-3">
                                <p class="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                    {{ $t('tours.totalPackagePrice') }}
                                </p>

                                <div class="mt-0.5 flex flex-wrap items-baseline gap-x-1">
                                    <span class="text-lg font-extrabold leading-none text-skyblue">
                                        ${{ Number(packageItem.total_amount_usd || 0).toLocaleString() }}
                                    </span>

                                    <span class="text-lg font-bold text-gray-500">
                                        ≈ ₱{{ Number(packageItem.total_amount || 0).toLocaleString() }} PHP
                                    </span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
                <!-- Seasonal Title & Description -->
                <!-- <div v-if="pkg.id === 9 || pkg.id === 10"> -->
                <div>
                    <p class="pt-4 text-xs font-bold uppercase tracking-[0.18em] text-sky-500">
                        {{ $t('accommodationDetails.accommodation') }}
                    </p>
                    <h1 class="mt-1 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{{ pkg.title }}</h1>
                    <div class="mt-2 flex flex-wrap items-center gap-3">
                        <RatingSummary :average="pkg.average_rating" :total="pkg.total_reviews" />
                    </div>
                </div>
                <div class="mb-7 rounded-xl border border-sky-100 bg-sky-50/70 p-4 md:mb-8 md:p-5">
                    <div class="border-l-2 border-sky-400 pl-4">
                        <p class="text-sm leading-6 text-slate-600 md:text-base">
                            {{ pkg.description }}
                        </p>
                    </div>
                </div>


                <!-- Inclusions -->
                <div class="my-6 md:my-8">
                    <div v-if="pkg && pkg.inclusion && pkg.inclusion.length">
                        <div class="mb-4 flex items-center gap-3 md:mb-5">
                            <!-- Plus Icon with Box Background -->
                            <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-500">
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

                            <span class="text-base font-bold text-slate-900 md:text-lg">
                                {{ $t('packageDetails.inclusions') }}
                            </span>
                        </div>

                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                            <div
                                v-for="inc in pkg.inclusion"
                                :key="inc.title"
                                class="flex items-center gap-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 transition-colors hover:border-blue-200"
                            >
                                <div class="flex-shrink-0">
                                    <div
                                        class="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-skyblue)]"
                                    >
                                        <svg
                                            class="h-4 w-4 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                stroke-width="2"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                <div>
                                    <span class="text-sm font-medium text-slate-800 md:text-base">
                                        {{ inc.title }}
                                    </span>

                                    <p
                                        v-if="inc.description"
                                        class="mt-0.5 text-xs text-slate-500 md:text-sm"
                                    >
                                        {{ inc.description }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        v-else
                        class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8"
                    >
                        <div class="mb-3">
                            <svg
                                class="h-12 w-12 text-slate-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="1.5"
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>

                        <h3 class="mb-1 text-sm font-medium text-slate-600">
                            {{ $t('packageDetails.noInclusions') }}
                        </h3>

                        <p class="max-w-xs text-center text-xs text-slate-500">
                            {{ $t('packageDetails.inclusionsHint') }}
                        </p>
                    </div>
                    <!-- Package Actions -->
                    <div
                        class="mt-8 border-t border-slate-100 pt-6 md:mt-10 md:pt-8"
                    >
                        <div class="flex flex-col gap-3 sm:flex-row">
                            <button
                                @click="addToTripCart"
                                :disabled="isInCart"
                                :class="[
                                    'flex-1 rounded-lg border py-3 text-sm font-semibold transition-all duration-200',
                                    isInCart
                                        ? 'cursor-not-allowed border-green-200 bg-green-50 text-green-700'
                                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm',
                                ]"
                            >
                                <span
                                    v-if="isInCart"
                                    class="flex items-center justify-center gap-2"
                                >
                                    <svg
                                        class="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    {{ $t('cart.added') }}
                                </span>

                                <span v-else>{{ $t('actions.addToTripCart') }}</span>
                            </button>

                            <button
                                @click="bookNow"
                                class="flex-1 rounded-lg bg-[#2eb9f2] py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500"
                            >
                                {{ $t('actions.book') }}
                            </button>
                        </div>
                    </div>
                </div>


                <!-- Info Row: Location, Heart, Comment, Share -->
                <div class="mb-4 flex flex-wrap items-center gap-3 mt-3 text-slate-500" v-if="pkg.seasonal_tags?.some(tag => tag.slug !== 'featured-event')">
                    <div class="flex items-center gap-1">
                        <LocationIcon class="h-4 w-4 shrink-0 text-blue-500 md:h-5 md:w-5" />
                        <span class="text-xs text-slate-600 md:text-sm">CamSur Watersports Complex</span>
                    </div>
                    <div
                        class="flex cursor-pointer items-center gap-1 transition-transform hover:scale-110"
                        @click="toggleLike(pkg.id, $event)"
                        :class="{ 'opacity-50': likingPackages.has(pkg.id) }"
                    >
                        <HeartIcon class="h-4 w-4 shrink-0 md:h-5 md:w-5" :class="{ 'filter-red': isLiked(pkg.id) }" />
                        <span class="text-xs md:text-sm">{{ pkg.likes_count ?? 0 }}</span>
                    </div>
                </div>
                <!-- Image Gallery -->
                <div v-if="pkg.seasonal_tags === 'featured-event'" >
                    <div class="flex">
                        <div class="flex h-6 w-6 items-center justify-center rounded-md bg-black">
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

                        <div class="mx-3 mt-0.5 justify-center font-semibold">{{ $t('packageDetails.inclusions') }}</div>
                    </div>
                    <div class="grid grid-cols-1">
                        <div class="mx-3 mt-3 flex" v-for="(item, idx) in pkg.inclusion" :key="item?.id || item?.title || idx">
                            <svg class="h-5 w-5 shrink-0 text-sky-500" viewBox="0 0 67 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fill-rule="evenodd"
                                    clip-rule="evenodd"
                                    d="M33.5029 67C26.8773 67 20.4004 65.0353 14.8913 61.3542C9.3823 57.6732 5.08852 52.4412 2.55298 46.3199C0.0174439 40.1986 -0.645967 33.4629 0.646638 26.9645C1.93924 20.4661 5.12981 14.497 9.81487 9.81194C14.4999 5.12688 20.4691 1.93631 26.9674 0.643708C33.4658 -0.648896 40.2015 0.0145142 46.3228 2.55005C52.4442 5.08559 57.6762 9.37937 61.3572 14.8884C65.0382 20.3975 67.0029 26.8743 67.0029 33.5C67.0029 42.3848 63.4735 50.9056 57.191 57.1881C50.9086 63.4706 42.3877 67 33.5029 67ZM52.7359 21.856C52.3181 21.4382 51.822 21.1067 51.276 20.8805C50.7301 20.6544 50.1449 20.538 49.554 20.538C48.963 20.538 48.3778 20.6544 47.8319 20.8805C47.2859 21.1067 46.7898 21.4382 46.3719 21.856L27.344 40.886L19.1189 32.661C18.7011 32.2432 18.205 31.9117 17.659 31.6855C17.1131 31.4594 16.5279 31.343 15.937 31.343C15.346 31.343 14.7608 31.4594 14.2149 31.6855C13.6689 31.9117 13.1728 32.2432 12.7549 32.661C12.3371 33.0789 12.0056 33.575 11.7795 34.1209C11.5533 34.6669 11.4369 35.252 11.4369 35.843C11.4369 36.434 11.5533 37.0191 11.7795 37.5651C12.0056 38.1111 12.3371 38.6071 12.7549 39.025L24.069 50.339C25.0191 51.1462 26.2347 51.5726 27.4809 51.5357C28.7271 51.4987 29.9153 51.0011 30.816 50.139L52.7359 28.219C53.579 27.3752 54.0525 26.2313 54.0525 25.0385C54.0525 23.8458 53.579 22.7018 52.7359 21.858V21.856Z"
                                    fill="#2eb9f2"
                                />
                            </svg>
                            <p class="mx-3 text-sm">{{ item.title }}</p>
                        </div>
                    </div>
                </div>


                <!-- Comment Section -->
                <div class="my-6 md:my-8">
                    <div class="rounded-lg bg-white p-4 shadow md:rounded-xl">
                        <h3 class="mb-3 text-base font-semibold text-slate-900 md:text-lg">{{ $t('comments.titleCount', { count: comments.length }) }}</h3>

                        <!-- Add Comment Form -->
                        <div class="mb-4 flex gap-3">
                            <input
                                v-model="commentInput"
                                @keyup.enter="addComment"
                                type="text"
                                :placeholder="$t('comments.placeholder')"
                                class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                :disabled="isCommenting"
                            />
                            <button
                                @click="addComment"
                                :disabled="!commentInput?.trim() || isCommenting"
                                class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-300"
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
                            <div v-for="comment in comments" :key="comment.id" class="rounded-lg border border-slate-100 bg-slate-50 p-3">
                                <div class="mb-2 flex items-center gap-2">
                                    <div class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-semibold text-white">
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
                                            <button @click="openCommentId = openCommentId === comment.id ? null : comment.id" :aria-label="$t('comments.options')" class="mx-1 mb-5">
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
                                        class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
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

                <!-- Terms and Conditions -->
                <div class="my-6 md:my-8" v-if="pkg.seasonal_tags === 'featured-event'">
                    <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                        <!-- <div class="font-semibold text-slate-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div> -->
                        <div>
                            <div v-for="item in accordionItems" :key="item.title" class="mb-1 border-b border-gray-300 last:border-b-0">
                                <span class="text-sm font-medium text-slate-800 md:text-base">{{ $t('packageDetails.accordion.terms') }}</span>
                                <div class="px-2 text-xs text-slate-600 md:text-sm">
                                    {{ $t('accommodationDetails.termsContent') }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Reviews: hidden when the accommodation has none -->
                <PackageReviews v-if="pkg?.id" type="accommodation_package" :id="pkg.id" />

                <!-- Info Row: Rating, Duration, Max -->
                <div v-if="recommendations.length" class="mt-8 md:my-10">
                    <h2 class="mb-3 text-base font-bold text-slate-900 md:mb-4 md:text-lg">{{ $t('packageDetails.dontMiss') }}</h2>
                    <div class="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                        <Link
                            v-for="rec in recommendations"
                            :key="rec.id"
                            :href="route('accommodations.show', { locale, id: rec.id })"
                            class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm md:gap-4 md:rounded-xl"
                        >
                            <img
                                :src="getRecommendationImage(rec)"
                                :alt="rec.title"
                                class="h-12 w-12 flex-shrink-0 rounded-lg object-cover md:h-16 md:w-16"
                                @error="onImageError($event)"
                            />
                            <div class="min-w-0 flex-1" >
                                <div class="truncate text-sm font-semibold text-slate-900 md:text-base">{{ rec.title }}</div>
                                <div class="mt-1 flex items-center gap-2 text-xs text-slate-500 md:text-sm">


                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
                <!-- Description Box -->

            </div>
        </div>
    </div>
    <AppFooter />
</template>

<script setup lang="ts">
import { locale, t } from '@/utils/i18n';
import PackageReviews from '@/components/PackageReviews.vue';
import RatingSummary from '@/components/RatingSummary.vue';
import SeoHead from '@/components/SeoHead.vue';
import { absoluteAsset, lodgingSchema, mediaFrom, namedUrl, plainText } from '@/utils/seo';
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
// import Breadcrumbs from '@/components/Breadcrumbs.vue';
import ToastContainer from '@/components/ToastContainer.vue';
import Card from '@/components/ui/card/Card.vue';
import { useCart } from '@/composables/useCart';
import { useToast } from '@/composables/useToast';
import { Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import 'pannellum/build/pannellum.css';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';
// import CardContent from '@/components/ui/card/CardContent.vue';
// import CardDescription from '@/components/ui/card/CardDescription.vue';
interface PackageImage {
    url: string;
}
interface Package {
    title: string;
    images: PackageImage[];
}
type commentValue = 'edit' | 'delete';
const commentOptions: { value: commentValue; label: string }[] = [
    { value: 'edit', label: 'Edit' },
    { value: 'delete', label: 'Delete' },
];

const props = defineProps<{ id: string; fallback?: any; pkg: Package }>();
// Seed from the server-fetched item (Inertia `fallback` prop) so SEO tags
// render during SSR. The client still refreshes this in onMounted.
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');

const groupedPackages = ref<any[]>([]);
const loadingGroupedPackages = ref(false);

const seoTitle = computed(() => pkg.value?.title || pkg.value?.name || t('meta.accommodationDetails.title'));

const seoDescription = computed(() => plainText(pkg.value?.summary || pkg.value?.description) || t('meta.accommodationDetails.description'));

const seoImage = computed(() => mediaFrom(pkg.value) || '');
const shareImage = computed(() => seoImage.value || absoluteAsset('/images/logo_blue.png') || '');

const canonicalUrl = computed(() => namedUrl('accommodations.show', { id: props.id }));

const lodgingJsonLd = computed(() =>
    lodgingSchema({
        name: pkg.value?.title || pkg.value?.name,
        description: pkg.value?.summary || pkg.value?.description,
        image: seoImage.value,
        url: canonicalUrl.value,
        location: pkg.value?.location,
        price: pkg.value?.price_per_person ?? pkg.value?.amount_per_pax,
        rating: pkg.value?.average_rating ?? pkg.value?.rating,
        reviewCount: pkg.value?.total_reviews,
    }),
);
// const showFullDescription = ref(false);
const recommendations = ref<any[]>([]);
const cacheKey = `packageDetails_${props.id}`;
const currentIndex = ref(0);

// Virtual Tour - Self-hosted Pannellum
const showVirtualTour = ref(false);

const panoramaViewerElement = ref<HTMLElement | null>(null);
let panoramaViewer: any = null;

const normalImages = computed(() => {
    return Array.isArray(pkg.value?.images)
        ? pkg.value.images.filter(
              (image: any) =>
                  image?.url &&
                  image.image_type !== 'panoramic'
          )
        : [];
});

const panoramicImages = computed(() => {
    return Array.isArray(pkg.value?.panoramic_images)
        ? pkg.value.panoramic_images.filter(
              (image: any) => image?.url
          )
        : [];
});

const hasVirtualTour = computed(() => {
    return panoramicImages.value.length > 0;
});



let panoramaViewerRequestId = 0;

function destroyPanoramaViewer() {
    // Invalidate any pending initialization.
    panoramaViewerRequestId++;

    if (panoramaViewer) {
        panoramaViewer.destroy();
        panoramaViewer = null;
    }
}

async function initializePanoramaViewer() {
    const requestId = ++panoramaViewerRequestId;

    await nextTick();

    if (
        !showVirtualTour.value ||
        !panoramaViewerElement.value ||
        !panoramicImages.value.length
    ) {
        return;
    }

    try {
        await import('pannellum');

        // Ignore initialization from an outdated package.
        if (
            requestId !== panoramaViewerRequestId ||
            !showVirtualTour.value ||
            !panoramaViewerElement.value
        ) {
            return;
        }

        if (panoramaViewer) {
            panoramaViewer.destroy();
            panoramaViewer = null;
        }

        const scenes: Record<string, any> = {};

        panoramicImages.value.forEach((image: any, index: number) => {
            scenes[`scene-${index}`] = {
                type: 'equirectangular',
                panorama: image.url,
                title:
                    image.caption ||
                    image.alt_text ||
                    image.original_name ||
                    `Panorama ${index + 1}`,
            };
        });

        panoramaViewer = (window as any).pannellum.viewer(
            panoramaViewerElement.value,
            {
                default: {
                    firstScene: 'scene-0',
                    sceneFadeDuration: 800,
                    autoLoad: true,
                },
                scenes,
            },
        );

    } catch (error) {
        console.error('Pannellum initialization error:', error);
    }
}

function selectPanoramaScene(index: number) {
    panoramaViewer?.loadScene(`scene-${index}`);
}

// Initialize when the 360 Tour tab is opened.
watch(showVirtualTour, async (visible) => {
    if (visible) {
        await initializePanoramaViewer();
    } else {
        destroyPanoramaViewer();
    }
});

watch(showVirtualTour, async (visible) => {
    if (visible) {
        await initializePanoramaViewer();
    } else {
        destroyPanoramaViewer();
    }
});

onBeforeUnmount(() => {
    destroyPanoramaViewer();
});

let intervalId: number | null | undefined = null;

function onImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    if (target) target.src = '/images/logo_blue.png';
}

// Cart functionality similar to Tour Packages
const { addToCart, getCartItems } = useCart();
const { showSuccess } = useToast();

const isInCart = computed(() => {
    if (!pkg.value) return false;
    return !!getCartItems.value.find((item) => item.id === String(pkg.value.id) && item.type === 'accommodation');
});

function addToTripCart() {
    if (!pkg.value) return;
    if (isInCart.value) return;

    // Resolve image
    const image = pkg.value.featured_image || pkg.value.images?.[0]?.url || '/images/logo_blue.png';

    // Resolve pax
    const pax = Number(pkg.value.number_of_pax ?? 1) || 1;

    // Resolve price per person from available fields
    let pricePerPerson = Number(pkg.value.amount_per_pax ?? pkg.value.price_per_person ?? 0);
    if (!pricePerPerson) {
        const totalAmount = Number(pkg.value.total_amount ?? 0);
        if (totalAmount && pax > 0) pricePerPerson = Math.round(totalAmount / pax);
    }

    // Booking must be made at least 1 day in advance → use day after tomorrow
    const dayAfterTomorrow = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    // addToCart payload
    const cartItem = {
        id: String(pkg.value.id),
        type: 'accommodation' as const,
        title: pkg.value.title || pkg.value.description || 'Accommodation Package',
        image,
        price: pricePerPerson || 0,
        pax,
        date: dayAfterTomorrow,
        adult: pax,
        child: 0,
        senior: 0,
    };

    // addToCart({ ...old minimal payload... })
    addToCart(cartItem);
    showSuccess(t('cart.addedTitle'));
}

function bookNow() {
    if (!pkg.value) return;

    router.visit(`${route('packages.book', { locale: locale.value, id: pkg.value.id })}?type=accommodation`);
}

// Use Vite env base URL for external API calls
const API_BASE = import.meta.env.VITE_EXTERNAL_API_BASE as string;
// const todayStr = new Date().toISOString().slice(0, 10);

onMounted(() => {
    fetchUser();
});

const user = ref(null);
const isLoadingUser = ref(true);

// Like functionality state
const likedPackages = ref<Set<number>>(new Set());
const likingPackages = ref<Set<number>>(new Set());

// Comment functionality state
const comments = ref<any[]>([]);
const isCommentOpen = ref(false);
const openCommentId = ref<number | null>(null);
const editCommentId = ref<number | null>(null);
const commentInput = ref<string>('');
const commentEditInput = ref<string>('');
const isCommenting = ref<boolean>(false);
const isEditingComment = ref<boolean | number>(false);
const loadingComments = ref<boolean>(false);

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

// Accordion state and items
const accordionItems = [
    {
        title: 'Terms and Conditions',
        content:
            'By booking this accomodation, you agree to our terms and conditions. Cancellation policy, refund policy, and other important terms apply.',
    },
];

function getRecommendationImage(rec: any) {
    if (rec.images && rec.images.length && rec.images[0].url) return rec.images[0].url;
    return '/images/logo_blue.png';
}

async function fetchRecommendations() {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages`, { headers: { Accept: 'application/json' } });
        if (!res.ok) return;
        const data = await res.json();
        let recs = Array.isArray(data.data) ? data.data : data;
        recs = recs.filter((p: any) => p.id !== pkg.value?.id).slice(0, 5);
        recommendations.value = recs;
    } catch {}
}

// Clicking the image will display it big in modal 
const isImageModalOpen = ref(false);

const openImageModal = () => {
    isImageModalOpen.value = true;
};

const closeImageModal = () => {
    isImageModalOpen.value = false;
};

const previousModalImage = () => {
    if (normalImages.value.length > 1) {
        currentIndex.value =
            (currentIndex.value - 1 + normalImages.value.length) %
            normalImages.value.length;
    }
};

const nextModalImage = () => {
    if (normalImages.value.length > 1) {
        currentIndex.value =
            (currentIndex.value + 1) % normalImages.value.length;
    }
};

// Preview images for 'Here's what's ahead'
onMounted(async () => {
    loading.value = true;
    error.value = '';

    const cache = localStorage.getItem(cacheKey);

    if (cache) {
        const parsed = JSON.parse(cache);

        if (parsed.timestamp && Date.now() - parsed.timestamp < 10 * 60 * 1000) {
            pkg.value = parsed.data;
            loading.value = false;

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

    if (normalImages.value.length > 1) {
        intervalId = window.setInterval(() => {
            if (!normalImages.value.length) return;

            currentIndex.value =
                (currentIndex.value + 1) % normalImages.value.length;
        }, 10000);
    }
}
watch(
    () => pkg.value?.id,
    async () => {
        currentIndex.value = 0;
        showVirtualTour.value = false;
        startImageCarousel();

        await fetchComments();
    },
);

onBeforeUnmount(() => {
    if (intervalId) {
        clearInterval(intervalId);
    }
});
async function fetchPackageDetails(updateCache = true) {
    try {
        const res = await fetch(`${API_BASE}/accommodation-packages/${props.id}`, {
            headers: { Accept: 'application/json' },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch package details');
        }

        const data = await res.json();

        const freshPackage = data.data || data;

        // console.log('API package:', freshPackage);
        // console.log('API virtual tour:', freshPackage?.virtual_tour_url);

        // Always update Vue with the latest API data
        pkg.value = freshPackage;

        // console.log('Vue package:', pkg.value);
        // console.log('Vue virtual tour:', pkg.value?.virtual_tour_url);

        //call the package_group
        await fetchGroupedPackages();
        // console.log('Vue package:', pkg.value);

        // Save fresh data to cache when requested
        if (updateCache) {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({
                    data: freshPackage,
                    timestamp: Date.now(),
                }),
            );
        }

        await fetchRecommendations();
        await fetchUserLikedPackages();
        await fetchComments();

    } catch (e: any) {
        console.error('Package fetch error:', e);

        if (props.fallback) {
            pkg.value = props.fallback;
        }

        error.value = t('errors.loadPackage');
    } finally {
        loading.value = false;
    }
}

async function fetchGroupedPackages() {
    const packageGroup = pkg.value?.package_group?.trim();

    console.log('Current package:', pkg.value);
    console.log('Package group:', packageGroup);

    if (!packageGroup) {
        groupedPackages.value = [];
        return;
    }

    loadingGroupedPackages.value = true;

    try {
        const params = new URLSearchParams({
            package_group: packageGroup,
            per_page: '300',
        });

        const url = `${API_BASE}/accommodation-packages?${params.toString()}`;

        console.log('Grouped packages URL:', url);

        const res = await fetch(url, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch grouped packages');
        }

        const data = await res.json();

        console.log('Grouped packages API response:', data);

        const packages = Array.isArray(data.data) ? data.data : [];

        groupedPackages.value = packages.sort(
            (a: any, b: any) =>
                Number(a.total_amount ?? Number.MAX_SAFE_INTEGER) -
                Number(b.total_amount ?? Number.MAX_SAFE_INTEGER),
        );

        // console.log('Grouped packages:', groupedPackages.value);
    } catch (e) {
        console.error('Grouped packages fetch error:', e);
        groupedPackages.value = [];
    } finally {
        loadingGroupedPackages.value = false;
    }
}

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        window.location.href = '/login';
    }

    likingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/likes/toggle`,
            {
                type: 'accommodation_package',
                id: packageId,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Toggle the liked state
        if (likedPackages.value.has(packageId)) {
            likedPackages.value.delete(packageId);
            // Update the like count in the package
            if (pkg.value) {
                pkg.value.likes_count = Math.max(0, (pkg.value.likes_count || 0) - 1);
            }
        } else {
            likedPackages.value.add(packageId);
            // Update the like count in the package
            if (pkg.value) {
                pkg.value.likes_count = (pkg.value.likes_count || 0) + 1;
            }
        }
    } catch (error) {
        console.error('Error toggling like:', error);
        alert(t('errors.likeFailed'));
    } finally {
        likingPackages.value.delete(packageId);
    }
}

function isLiked(packageId: number): boolean {
    return likedPackages.value.has(packageId);
}

// Fetch user's liked packages
async function fetchUserLikedPackages() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await axios.get(`${API_BASE}/likes/user/`, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
            },
        });

        if (response.data && response.data.success && Array.isArray(response.data.data)) {
            // Clear existing liked packages
            likedPackages.value.clear();

            // Add accommodation packages that are liked
            response.data.data.forEach((like: any) => {
                if (like.type === 'accommodation_package' && like.resource_id) {
                    likedPackages.value.add(like.resource_id);
                }
            });
        }
    } catch (error) {
        console.error('Error fetching user liked packages:', error);
    }
}

// Comment functionality
async function addComment() {
    const comment = commentInput.value?.trim();
    if (!comment || !pkg.value?.id) return;

    if (isCommenting.value) return; // Prevent multiple submissions

    const token = localStorage.getItem('token');
    if (!token) {
        alert(t('comments.loginToAdd'));
        return;
    }

    isCommenting.value = true;

    try {
        await axios.post(
            `${API_BASE}/comments`,
            {
                type: 'accommodation_package',
                id: pkg.value.id,
                content: comment,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Clear the input
        commentInput.value = '';

        // Update the comment count
        if (pkg.value) {
            pkg.value.comments_count = (pkg.value.comments_count || 0) + 1;
        }

        // Refresh comments to show the new one
        await fetchComments();

        alert(t('comments.added'));
    } catch (error) {
        console.error('Error adding comment:', error);
        alert(t('comments.addFailed'));
    } finally {
        isCommenting.value = false;
    }
}

async function fetchComments() {
    if (!pkg.value?.id) return;

    loadingComments.value = true;

    try {
        const response = await axios.get(`${API_BASE}/comments/accommodation_package/${pkg.value.id}`, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (response.data && Array.isArray(response.data)) {
            comments.value = response.data;
        } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
            comments.value = response.data.data;
        }
    } catch (error) {
        console.error('Error fetching comments:', error);
    } finally {
        loadingComments.value = false;
    }
}

async function deleteComment(commentId: number) {
    if (!pkg.value?.id || !commentId) return;

    const token = localStorage.getItem('token');
    if (!token) {
        alert(t('comments.loginToDelete'));
        return;
    }

    const confirmed = confirm('Are you sure you want to delete this comment?');
    if (!confirmed) return;

    try {
        await axios.delete(
            `${API_BASE}/comments/${commentId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        alert(t('comments.deleted'));
        await fetchComments(); // refresh list
    } catch (error) {
        console.error('Error deleting comment:', error);
        alert(t('comments.deleteFailed'));
    }
}

async function editComment() {
    if (!pkg.value?.id) return;

    const comment = commentEditInput.value?.trim();
    if (!comment || !editCommentId.value) return;

    const token = localStorage.getItem('token');
    if (!token) {
        alert(t('comments.loginToEdit'));
        return;
    }

    try {
        await axios.put(
            `${API_BASE}/comments/${editCommentId.value}`,
            {
                content: comment,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        alert(t('comments.edited'));
        commentEditInput.value = '';
        isEditingComment.value = false;
        editCommentId.value = null;
        await fetchComments(); // refresh list
    } catch (error) {
        console.error('Error editing comment:', error);
        alert(t('comments.editFailed'));
    }
}

function commentActions(value: commentValue, commentId: number) {
    if (!pkg.value?.id) return;

    if (value === 'edit') {
        isEditingComment.value = true;
        editCommentId.value = commentId;
        const target = comments.value.find((c) => c.id === commentId);
        commentEditInput.value = target?.content || '';
    } else if (value === 'delete') {
        deleteComment(commentId);
    }
    openCommentId.value = null;
    isCommentOpen.value = false;
}

function formatDate(dateString: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

// Share functionality
async function incrementShare(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (sharingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        alert(t('share.loginRequired'));
        return;
    }

    sharingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/shares/increment`,
            {
                type: 'accommodation_package',
                id: packageId,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        // Update the share count in the package
        if (pkg.value) {
            pkg.value.share_count = (pkg.value.share_count || 0) + 1;
        }

        // Show success message
        alert(t('share.success'));
    } catch (error) {
        console.error('Error incrementing share:', error);
        alert(t('share.failed'));
    } finally {
        sharingPackages.value.delete(packageId);
    }
}


const loadingSelectedPackage = ref(false);

let packageSelectionRequestId = 0;

async function selectPackage(selectedPackage: any) {
    if (
        !selectedPackage ||
        selectedPackage.id === pkg.value?.id ||
        loadingSelectedPackage.value
    ) {
        return;
    }

    const requestId = ++packageSelectionRequestId;

    loadingSelectedPackage.value = true;

    try {
        const res = await fetch(
            `${API_BASE}/accommodation-packages/${selectedPackage.id}`,
            {
                headers: {
                    Accept: 'application/json',
                },
            },
        );

        if (!res.ok) {
            throw new Error('Failed to fetch selected package details');
        }

        const data = await res.json();
        const fullPackage = data.data || data;

        if (requestId !== packageSelectionRequestId) {
            return;
        }

        // Reset the current gallery and Pannellum instance.
        destroyPanoramaViewer();

        showVirtualTour.value = false;
        isImageModalOpen.value = false;
        currentIndex.value = 0;

        // Update the selected package with its complete API data.
        pkg.value = fullPackage;

    } catch (error) {
        console.error('Failed to select package:', error);
    } finally {
        if (requestId === packageSelectionRequestId) {
            loadingSelectedPackage.value = false;
        }
    }
}
</script>

<style scoped>
/* Like functionality styles */
.filter-red {
    filter: invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%);
}
</style>
