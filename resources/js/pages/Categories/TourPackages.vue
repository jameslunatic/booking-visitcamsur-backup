<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  categoryData: any
}>()

defineOptions({
  name: 'TourPackages',
})

type Image = { full_url?: string; url?: string }
type PackageItem = {
  id: number
  slug: string
  title: string
  description?: string
  likes_count?: number
  comments_count?: number
  images?: Image[]
  category?: { name?: string }
}

const packages = computed<PackageItem[]>(() => {
  if (Array.isArray(props.categoryData)) return props.categoryData as PackageItem[]
  // Some APIs return { data: [...] }
  if (props.categoryData && Array.isArray((props.categoryData as any).data)) {
    return (props.categoryData as any).data as PackageItem[]
  }
  return []
})

const getImage = (item: PackageItem) => {
  const src = item?.images?.[0]?.full_url || item?.images?.[0]?.url
  return typeof src === 'string' ? src : ''
}
</script>

<template>
  <section class="tp-fixed-theme">
    <div class="tp-container">
      <header class="tp-header">
        <div>
          <h1 class="tp-title">Tour Packages</h1>
          <p class="tp-subtitle">Discover activities and experiences around Camarines Sur</p>
        </div>
      </header>

      <div v-if="packages.length === 0" class="tp-empty">
        <p>No tour packages found.</p>
      </div>

      <div v-else class="tp-grid">
        <article v-for="item in packages" :key="item.id" class="tp-card">
          <div class="tp-image-wrap">
            <img v-if="getImage(item)" :src="getImage(item)" :alt="item.title" class="tp-image" loading="lazy" />
            <div v-else class="tp-image-fallback" aria-hidden="true"></div>
            <div class="tp-badge" v-if="item.category?.name">{{ item.category.name }}</div>
          </div>

          <div class="tp-body">
            <h2 class="tp-card-title">{{ item.title }}</h2>
            <p class="tp-desc" v-if="item.description">{{ item.description }}</p>

            <div class="tp-meta">
              <span class="tp-pill" title="Likes">❤ {{ item.likes_count ?? 0 }}</span>
              <span class="tp-dot" aria-hidden="true">•</span>
              <span class="tp-pill" title="Comments">💬 {{ item.comments_count ?? 0 }}</span>
            </div>

            <!-- Optional action; keep as button without navigation to avoid unknown routes -->
            <div class="tp-actions">
              <button type="button" class="tp-button" @click="$emit('view', item)">View details</button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Fixed light theme wrapper to ignore global dark mode */
.tp-fixed-theme {
  background: #f7f7fb !important;
  color: #0f172a !important; /* slate-900 */
}

.tp-container {
  max-width: 1200px;
  margin-inline: auto;
  padding: 2rem 1rem;
}

.tp-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.tp-title {
  font-size: clamp(1.5rem, 2vw + 1rem, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
}

.tp-subtitle {
  margin: 0.25rem 0 0 0;
  color: #475569; /* slate-600 */
  font-size: 0.95rem;
}

.tp-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
}

@media (min-width: 640px) {
  .tp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .tp-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.tp-card {
  background: #ffffff !important;
  border: 1px solid #e5e7eb; /* gray-200 */
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(2, 6, 23, 0.06);
  display: flex;
  flex-direction: column;
}

.tp-image-wrap {
  position: relative;
  height: 200px; /* fixed height for consistent card sizing */
  background: linear-gradient(135deg, #e2e8f0, #cbd5e1); /* slate-200 -> slate-300 */
}

.tp-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (min-width: 640px) {
  .tp-image-wrap { height: 220px; }
}
@media (min-width: 1024px) {
  .tp-image-wrap { height: 240px; }
}

.tp-image-fallback {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: #334155; /* slate-700 */
  font-weight: 700;
  font-size: 2.5rem;
}

.tp-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(15, 23, 42, 0.85); /* slate-900 */
  color: #fff;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: saturate(140%) blur(6px);
}

.tp-body {
  padding: 14px 14px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tp-card-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.tp-desc {
  margin: 0;
  color: #475569; /* slate-600 */
  font-size: 0.92rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tp-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #334155; /* slate-700 */
  font-size: 0.85rem;
}

.tp-pill {
  background: #f1f5f9; /* slate-100 */
  border: 1px solid #e2e8f0; /* slate-200 */
  padding: 4px 8px;
  border-radius: 999px;
}

.tp-dot { opacity: 0.5; }

.tp-actions { margin-top: auto; }

.tp-button {
  width: 100%;
  background: #0ea5e9; /* sky-500 */
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 12px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.08s ease, box-shadow 0.2s ease, background 0.2s ease;
  box-shadow: 0 6px 18px rgba(14, 165, 233, 0.25);
}

.tp-button:hover { background: #0284c7; /* sky-600 */ }
.tp-button:active { transform: translateY(1px); box-shadow: 0 4px 12px rgba(2, 132, 199, 0.35); }

.tp-empty {
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  color: #334155;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}
</style>