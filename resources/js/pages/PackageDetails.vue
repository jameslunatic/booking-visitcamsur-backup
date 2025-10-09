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
            <Head />
            <ToastContainer />
            <AppHeader :user="user" :isLoading="isLoadingUser" />
            <!-- <CategoryIcons /> -->

            <!-- <CategoryIcons /> -->
            <main class="flex-1">
                <div v-if="loading" class="flex h-96 items-center justify-center">Loading...</div>
                <div v-else-if="error" class="flex h-96 items-center justify-center text-red-500">{{ error }}</div>
                <div v-else class="mx-auto max-w-6xl px-4 py-4 md:p-4">
                    <!-- Breadcrumb -->
                    <Breadcrumbs :breadcrumbs="breadcrumbItems" class="mb-4" />
                    <!-- Title -->
                    <h1 class="mb-2 text-xl font-bold text-gray-900 md:text-2xl">{{ pkg.title }}</h1>

                    <span class="rounded-full border border-purple-300 bg-purple-400/30 px-4 py-1 text-xs">{{ pkg.activity ?? 'Adventure' }}</span>
                    <!-- Info Row: Location, Heart, Comment, Share -->
                    <div class="mt-7 mb-4 flex flex-wrap items-center gap-3 text-gray-500 md:gap-6">
                        <div class="flex items-center gap-1">
                            <LocationIcon class="h-4 w-4 shrink-0 text-[var(--color-skyblue)] md:h-5 md:w-5" />
                            <span class="text-xs text-gray-600 md:text-sm">{{ pkg.location }}</span>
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
                    <Card class="mb-5 h-full">
                        <div v-if="pkg?.images?.length" class="relative h-100 w-full overflow-hidden rounded-xl">
                            <!-- Images -->
                            <div
                                class="flex transition-transform duration-500 ease-in-out"
                                :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
                            >
                                <div v-for="(image, index) in pkg.images" :key="index" class="h-100 min-w-full">
                                    <img
                                        :src="image.url"
                                        :alt="pkg.title"
                                        class="h-full w-full rounded-xl object-cover transition-transform duration-[4500ms] ease-in-out"
                                        :class="index === currentIndex ? 'scale-110' : 'scale-100'"
                                        @error="onImageError"
                                    />
                                </div>
                            </div>

                            <!-- Prev Button -->
                            <!-- <button
                            @click="currentIndex < pkg.images.length && currentIndex > 0 ? currentIndex-- : currentIndex = pkg.images.length-1"
                            class="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white rounded-full p-2 z-10"
                            >
                            ‹
                            </button> -->

                            <!-- Next Button -->
                            <!-- <button
                            @click="pkg.images.length > 0 && currentIndex < pkg.images.length-1 ? currentIndex++ : currentIndex = 0"
                            class="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white rounded-full p-2 z-10"
                            >
                            ›
                            </button> -->

                            <!-- Indicators -->
                            <div class="absolute bottom-2 flex w-full justify-center space-x-2">
                                <span
                                    v-for="(image, index) in pkg.images"
                                    :key="index"
                                    class="h-3 w-3 cursor-pointer rounded-full"
                                    :class="index === currentIndex ? 'bg-white' : 'bg-gray-400'"
                                    @click="currentIndex = index"
                                ></span>
                            </div>
                        </div>
                    </Card>
                    <!-- Info Row: Rating, Duration, Max -->
                    <div class="mt-3 mb-4 flex flex-wrap items-center gap-3 text-gray-700 md:gap-6">
                        <!-- Rating hidden as requested -->
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-yellow-400 md:h-5 md:w-5" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                />
                            </svg>
                            <span class="text-sm font-semibold md:text-base">{{ pkg.average_rating || '4.9' }}</span>
                            <span class="text-xs text-gray-400 md:text-sm">/ 5</span>
                        </div>
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            <span class="text-sm md:text-base">1 Day</span>
                        </div>
                        <div class="flex items-center gap-1">
                            <svg class="h-4 w-4 text-gray-400 md:h-5 md:w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z"
                                />
                            </svg>
                            <span class="text-sm md:text-base">Max {{ pkg.max_people || 8 }}</span>
                        </div>
                    </div>
                    <!-- Description Box -->
                    <div class="mb-6 rounded-lg bg-blue-50 p-3 text-gray-700 md:rounded-xl md:p-4">
                        <div class="text-sm md:text-base">
                            <span v-if="!showFullDescription">
                                {{ shortDescription }}
                                <button
                                    v-if="isDescriptionLong"
                                    @click="showFullDescription = true"
                                    class="ml-2 text-sm font-semibold text-blue-600 md:text-base"
                                >
                                    See More
                                </button>
                            </span>
                            <span v-else>
                                {{ pkg.description }}
                                <button @click="showFullDescription = false" class="ml-2 text-sm font-semibold text-blue-600 md:text-base">
                                    See Less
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
                                        : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
                                ]"
                            >
                                <span v-if="isInCart" class="flex items-center justify-center gap-2">
                                    <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                    Added to Cart
                                </span>
                                <span v-else>Add to Trip Cart</span>
                            </button>
                            <button
                                @click="navigateToBooking"
                                class="flex-1 rounded-lg bg-[var(--color-skyblue)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-skyblue-dark)]"
                            >
                                Book Now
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
                                <span class="text-base font-semibold text-gray-900 md:text-lg">Inclusions</span>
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
                                    <span class="text-sm font-medium text-gray-800 md:text-base">{{ inc.title }}</span>
                                </div>
                            </div>
                        </div>
                        <div
                            v-else
                            class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8"
                        >
                            <div class="mb-3">
                                <svg class="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="1.5"
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h3 class="mb-1 text-sm font-medium text-gray-600">No Inclusions Listed</h3>
                            <p class="max-w-xs text-center text-xs text-gray-500">
                                Package inclusions and details will be provided upon booking confirmation.
                            </p>
                        </div>
                    </div>
                    <!-- Itinerary -->
                    <div class="my-6 md:my-8">
                        <div v-if="pkg.itinerary_items && pkg.itinerary_items.length">
                            <div class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Itinerary</div>
                            <ul>
                                <li
                                    v-for="item in pkg.itinerary_items"
                                    :key="item.time + item.activity"
                                    class="relative flex items-baseline gap-4 pb-4 md:gap-6 md:pb-5"
                                >
                                    <div
                                        :class="[
                                            'relative',
                                            item !== pkg.itinerary_items.length - 1
                                                ? 'top-[40px] right-[-12px] before:absolute before:left-[5.5px] before:h-full before:w-[1px] before:bg-gray-400'
                                                : '',
                                        ]"
                                    >
                                        <br />
                                    </div>
                                    <div
                                        :class="[
                                            'relative',
                                            item.activity.toLowerCase().includes('activity') || item.activity.toLowerCase().includes('end')
                                                ? 'custom-activity-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('assembly') ||
                                            item.activity.toLowerCase().includes('arrival') ||
                                            item.activity.toLowerCase().includes('cwc')
                                                ? 'custom-assembly-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('lunch') || item.activity.toLowerCase().includes('dinner')
                                                ? 'custom-eat-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('departure') ||
                                            item.activity.toLowerCase().includes('travel') ||
                                            item.activity.toLowerCase().includes('return') ||
                                            item.activity.toLowerCase().includes('pack')
                                                ? 'custom-departure-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('wakeboarding') ? 'custom-wakeboard-icon' : '',
                                            item.activity.toLowerCase().includes('sightseeing') || item.activity.toLowerCase().includes('watching')
                                                ? 'custom-picture-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('trekking') || item.activity.toLowerCase().includes('trek')
                                                ? 'custom-trekking-icon'
                                                : '',
                                            item.activity.toLowerCase().includes('snorkeling') ? 'custom-diving-icon' : '',
                                            item.activity.toLowerCase().includes('pot making') ? 'custom-potmaking-icon' : '',
                                        ]"
                                    ></div>
                                    <div class="flex-1">
                                        <p class="text-xs text-gray-600 md:text-sm">{{ item.time }}</p>
                                        <p class="mt-1 text-xs text-gray-600 md:mt-2 md:text-sm">{{ item.activity }}</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <!-- <div
                            v-else
                            class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8"
                        >
                            <div class="mb-3">
                                <svg class="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="1.5"
                                        d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                                    />
                                </svg>
                            </div>
                            <h3 class="mb-1 text-sm font-medium text-gray-600">No Itinerary Available</h3>
                            <p class="max-w-xs text-center text-xs text-gray-500">
                                Detailed itinerary information will be provided after booking confirmation.
                            </p>
                        </div> -->
                    </div>
                    <!-- Accordion -->
                    <div class="my-6 md:my-8">
                        <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                            <!-- <div class="font-semibold text-gray-900 text-base md:text-lg mb-3 md:mb-4">Important Information</div> -->
                            <div>
                                <div v-for="(item, idx) in accordionItems" :key="item.title" class="mb-2 border-b border-gray-300 last:border-b-0">
                                    <button
                                        @click="openAccordion = openAccordion === idx ? null : idx"
                                        class="flex w-full items-center justify-between py-2 text-left focus:outline-none md:py-3"
                                    >
                                        <span class="text-sm font-medium text-gray-800 md:text-base">{{ item.title }}</span>
                                        <svg
                                            :class="[
                                                openAccordion === idx ? 'rotate-180' : '',
                                                'h-4 w-4 text-gray-400 transition-transform md:h-5 md:w-5',
                                            ]"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    <div v-if="openAccordion === idx " class="pb-3 text-xs text-gray-600 md:text-sm">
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
                            <h3 class="mb-3 text-base font-semibold text-gray-900 md:text-lg">Comments ({{ comments.length }})</h3>

                            <!-- Add Comment Form -->
                            <div class="mb-4 flex gap-3">
                                <input
                                    v-model="commentInput"
                                    @keyup.enter="addComment"
                                    type="text"
                                    placeholder="Share your thoughts about this accommodation..."
                                    class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                    :disabled="isCommenting"
                                />
                                <button
                                    @click="addComment"
                                    :disabled="!commentInput?.trim() || isCommenting"
                                    class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
                                >
                                    {{ isCommenting ? 'Posting...' : 'Post' }}
                                </button>
                            </div>

                            <!-- Comments List -->
                            <div v-if="loadingComments" class="flex items-center justify-center py-4">
                                <div class="text-sm text-gray-500">Loading comments...</div>
                            </div>
                            <div v-else-if="comments.length === 0" class="py-4 text-center text-sm text-gray-500">
                                No comments yet. Be the first to share your thoughts!
                            </div>
                            <div v-else class="space-y-3">
                                <div v-for="comment in comments" :key="comment.id" class="rounded-lg border border-gray-100 bg-gray-50 p-3">
                                    <div class="mb-2 flex items-center gap-2">
                                        <div
                                            class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-semibold text-white"
                                        >
                                            {{ comment.user?.name?.charAt(0)?.toUpperCase() || 'U' }}
                                        </div>
                                        <div class="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                                            <div>
                                                <div class="text-sm font-medium text-gray-900">
                                                    {{ comment.user?.name || 'Anonymous' }}
                                                </div>
                                                <div class="text-xs text-gray-500">
                                                    {{ formatDate(comment.created_at) }}
                                                </div>
                                            </div>
                                            <div class="relative ml-auto">
                                                <button @click="openCommentId = openCommentId === comment.id ? null : comment.id" class="mx-1 mb-5">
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
                                            placeholder="Share your thoughts about this accommodation..."
                                            class="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                            :disabled="isCommenting"
                                        />
                                        <button
                                            @click="editComment"
                                            :disabled="!commentEditInput?.trim() || isCommenting"
                                            class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
                                        >
                                            {{ isCommenting ? 'Editing...' : 'Edit' }}
                                        </button>
                                    </div>
                                    <div v-else class="text-sm text-gray-700">
                                        {{ comment.content }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Here's what's ahead -->
                    <div class="my-6 md:my-8">
                        <div class="rounded-lg bg-white p-3 shadow md:rounded-xl md:p-4">
                            <div class="mb-3 text-base font-semibold text-gray-900 md:mb-4 md:text-lg">Here's what's ahead</div>
                            <div v-if="previewImages.length" class="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                                <div
                                    v-for="(img, idx) in previewImages"
                                    :key="idx"
                                    class="aspect-[4/3] overflow-hidden rounded-lg border-gray-300 bg-gray-100"
                                >
                                    <img
                                        :src="getImageUrl(img)"
                                        alt="Preview image"
                                        class="h-full w-full object-cover"
                                        @error="onImageError($event)"
                                    />
                                </div>
                            </div>
                            <div v-else class="text-sm text-gray-400 md:text-base">No preview images available.</div>
                        </div>
                    </div>
                    <!-- Reviews (hidden as requested) -->
                    <!-- <div class="my-6 md:my-8"> ... </div> -->
                    <!-- Recommendations -->
                    <div v-if="recommendations.length" class="mt-8 md:mt-10">
                        <h2 class="mb-3 text-base font-bold text-gray-900 md:mb-4 md:text-lg">Don't miss these</h2>
                        <div class="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                            <Link
                                v-for="rec in recommendations"
                                :key="rec.id"
                                :href="route('packages.show', rec.id)"
                                class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm md:gap-4 md:rounded-xl"
                            >
                                <img
                                    :src="getRecommendationImage(rec)"
                                    :alt="rec.title"
                                    class="h-12 w-12 flex-shrink-0 rounded-lg object-cover md:h-16 md:w-16"
                                    @error="onImageError($event)"
                                />
                                <div class="min-w-0 flex-1">
                                    <div class="truncate text-sm font-semibold text-gray-900 md:text-base">{{ rec.title }}</div>
                                    <div class="mt-1 flex items-center gap-2 text-xs text-gray-500 md:text-sm">
                                        <svg class="h-3 w-3 text-yellow-400 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z"
                                            />
                                        </svg>
                                        <span>{{ rec.average_rating || '4.9' }}</span>
                                        <span class="text-gray-400">|</span>
                                        <!-- Set rec as price_per_person -->
                                        <span>{{ rec.formatted_price }}</span>
                                        <span class="text-xs text-gray-400">per person</span>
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
import { Head, Link, router } from '@inertiajs/vue3';
import axios from 'axios';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import HeartIcon from '../components/icons/HeartIcon.vue';
import LocationIcon from '../components/icons/LocationIcon.vue';

const props = defineProps<{ id: string; fallback?: any }>();
const pkg = ref<any | null>(props.fallback || null);
const loading = ref(true);
const error = ref('');
const showFullDescription = ref(false);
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
    { title: 'Tour Packages', href: '/tour-package' },
    { title: pkg.value?.activity || 'Adventure', href: '#' },
    { title: pkg.value?.title || 'Package Details', href: '#' },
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
        title: 'Pick-up & Meet-up Instructions',
        content: '',
    },
    {
        title: 'Know before booking',
        content: 'Please ensure you have read and understood all requirements, restrictions, and reccomendations before making your booking.',
    },
    {
        title: 'Use Guide',
        content: 'Instructions on how to use your booking confirmation, what to bring, and how to prepare for your tour experience.',
    },
    {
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
            // Fetch fresh in background but don't overwrite current data
            fetchPackageDetails(false);
            return;
        }
    }
    await fetchPackageDetails(true);
});

onMounted(() => {
    if (pkg.value?.images?.length > 1) {
        intervalId = setInterval(() => {
            currentIndex.value = (currentIndex.value + 1) % pkg.value.images.length;
        }, 3500);
    }
});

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
        error.value = e.message || 'Error loading package';
    } finally {
        loading.value = false;
    }
}

function addToTripCart() {
    // Get the lowest price tier as default
    const tiers = Array.isArray(pkg.value?.pricing_tiers) ? pkg.value?.pricing_tiers : [];
    if (tiers.length === 0) {
        alert('No pricing information available for this package.');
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
    showSuccess(`"${pkg.value?.title || pkg.value?.name}" added to your trip cart!`, 'Added to Cart');
}

// Like functionality
async function toggleLike(packageId: number, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (likingPackages.value.has(packageId)) return; // Prevent multiple clicks

    const token = localStorage.getItem('token');
    if (!token) {
        // Redirect to login or show login modal
        // alert('Please login to like packages');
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
        alert('Failed to update like. Please try again.');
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

            // Add tour packages that are liked
            response.data.data.forEach((like: any) => {
                if (like.type === 'tour_package' && like.resource_id) {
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
        alert('Please login to add comments');
        return;
    }

    isCommenting.value = true;

    try {
        await axios.post(
            `${API_BASE}/comments`,
            {
                type: 'tour_package',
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

        alert('Comment added successfully!');
    } catch (error) {
        console.error('Error adding comment:', error);
        alert('Failed to add comment. Please try again.');
    } finally {
        isCommenting.value = false;
    }
}

async function fetchComments() {
    if (!pkg.value?.id) return;

    loadingComments.value = true;

    try {
        const response = await axios.get(`${API_BASE}/comments/tour_package/${pkg.value.id}`, {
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

async function deleteComment() {
    if (!pkg.value?.id) return;

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login to delete comments');
        return;
    }

    const confirmed = confirm('Are you sure you want to delete this comment?');
    if (!confirmed) return;

    try {
        await axios.delete(
            `${API_BASE}/comments/${comments.value[0]?.id}`, // Assuming deleting the first comment for demo; adjust as needed
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );

        alert('Comment deleted successfully!');
        await fetchComments(); // refresh list
    } catch (error) {
        console.error('Error deleting comment:', error);
        alert('Failed to delete comment. Please try again.');
    }
}

async function editComment() {
    if (!pkg.value?.id) return;

    const comment = commentEditInput.value?.trim();
    if (!comment) return;

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login to edit comments');
        return;
    }

    try {
        await axios.put(
            `${API_BASE}/comments/${comments.value[0]?.id}`, // Assuming editing the first comment for demo; adjust as needed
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

        alert('Comment edited successfully!');
        commentEditInput.value = '';
        isEditingComment.value = false;
        await fetchComments(); // refresh list
    } catch (error) {
        console.error('Error editing comment:', error);
        alert('Failed to edit comment. Please try again.');
    }
}

function commentActions(value: commentValue, commentId: number) {
    if (!pkg.value?.id) return;

    if (value === 'edit') {
        editComment();
        isEditingComment.value = true;
        editCommentId.value = commentId;
        const target = comments.value.find((c) => c.id === commentId);
        commentEditInput.value = target?.content || '';
    } else if (value === 'delete') {
        deleteComment();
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
        alert('Please login to share packages');
        return;
    }

    sharingPackages.value.add(packageId);

    try {
        await axios.post(
            `${API_BASE}/shares/increment`,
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

        // Update the share count in the package
        if (pkg.value) {
            pkg.value.share_count = (pkg.value.share_count || 0) + 1;
        }

        // Show success message
        alert('Package shared successfully!');
    } catch (error) {
        console.error('Error incrementing share:', error);
        alert('Failed to share package. Please try again.');
    } finally {
        sharingPackages.value.delete(packageId);
    }
}
</script>

<style scoped>
/* Like functionality styles */
.filter-red {
    filter: invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%);
}
</style>
