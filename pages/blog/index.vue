<script setup lang="ts">
import { blogPosts, type BlogPost } from '~/data/blogPosts'

const { t, locale } = useI18n()
const localePath = useLocalePath()

definePageMeta({ name: 'blog' })

useHead(() => {
  const isEn = locale.value === 'en'
  const title = isEn
    ? 'Legal Tech Blog: Privacy, Deadlines & Law Practice — Lexbell'
    : 'Blog Jurídico: Legaltech, Privacidad y Práctica Procesal — Lexbell'
  const desc = isEn
    ? 'Practical guides and insights on court deadlines, legal confidentiality, law firm management, and modern legal tech.'
    : 'Artículos y guías prácticas sobre computo de plazos procesales, secreto profesional, gestión de despachos y legaltech.'

  return {
    title,
    meta: [
      { name: 'description', content: desc },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc },
      { property: 'og:type', content: 'blog' }
    ]
  }
})

const isEn = computed(() => locale.value === 'en')

const selectedTopic = ref<string>('all')
const sortOrder = ref<'newest' | 'oldest'>('newest')
const openMenu = ref<'topic' | 'sort' | null>(null)
const toolbarRef = ref<HTMLElement | null>(null)

const topics = computed(() => {
  const map = new Map<string, string>()
  for (const post of blogPosts) {
    const key = post.category.es
    const label = isEn.value ? post.category.en : post.category.es
    if (!map.has(key)) map.set(key, label)
  }
  return Array.from(map.entries()).map(([key, label]) => ({ key, label }))
})

const selectedTopicLabel = computed(() => {
  if (selectedTopic.value === 'all') return isEn.value ? 'Topic' : 'Tema'
  const found = topics.value.find(item => item.key === selectedTopic.value)
  return found ? found.label : (isEn.value ? 'Topic' : 'Tema')
})

const filteredPosts = computed<BlogPost[]>(() => {
  const list = selectedTopic.value === 'all'
    ? [...blogPosts]
    : blogPosts.filter(p => p.category.es === selectedTopic.value)

  return list.sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime()
    return sortOrder.value === 'newest' ? diff : -diff
  })
})

function formatDate(iso: string) {
  try {
    const d = new Date(iso + 'T00:00:00')
    return d.toLocaleDateString(isEn.value ? 'en-US' : 'es-DO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  } catch {
    return iso
  }
}

const onClickOutside = (e: MouseEvent) => {
  if (toolbarRef.value && !toolbarRef.value.contains(e.target as Node)) {
    openMenu.value = null
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') openMenu.value = null
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="blog-index-page">
    <!-- MAIN SAP EDITORIAL BLOG CATALOG -->
    <section class="blog-catalog-section">
      <div class="apple-wrap-wide">
        <h1 class="blog-page-heading">
          {{ isEn ? 'Explore the latest blogs' : 'Explora los últimos artículos' }}
        </h1>

        <!-- SAP Filter & Sort Toolbar -->
        <div ref="toolbarRef" class="blog-toolbar">
          <div class="blog-toolbar-left">
            <div class="blog-filter-wrap">
              <button
                type="button"
                class="blog-filter-trigger"
                :aria-expanded="openMenu === 'topic'"
                @click="openMenu = openMenu === 'topic' ? null : 'topic'"
              >
                <span>{{ selectedTopicLabel }}</span>
                <svg class="blog-filter-chevron" :class="{ 'is-open': openMenu === 'topic' }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div v-if="openMenu === 'topic'" class="blog-dropdown-menu" role="listbox">
                <button
                  type="button"
                  class="blog-dropdown-item"
                  :class="{ 'is-active': selectedTopic === 'all' }"
                  @click="selectedTopic = 'all'; openMenu = null"
                >
                  {{ isEn ? 'All topics' : 'Todos los temas' }}
                </button>
                <button
                  v-for="item in topics"
                  :key="item.key"
                  type="button"
                  class="blog-dropdown-item"
                  :class="{ 'is-active': selectedTopic === item.key }"
                  @click="selectedTopic = item.key; openMenu = null"
                >
                  {{ item.label }}
                </button>
              </div>
            </div>
          </div>

          <div class="blog-toolbar-right">
            <div class="blog-filter-wrap">
              <button
                type="button"
                class="blog-filter-trigger"
                :aria-expanded="openMenu === 'sort'"
                @click="openMenu = openMenu === 'sort' ? null : 'sort'"
              >
                <span class="blog-sort-prefix">{{ isEn ? 'Sort by:' : 'Ordenar por:' }}</span>
                <strong>{{ sortOrder === 'newest' ? (isEn ? 'Latest' : 'Último') : (isEn ? 'Oldest' : 'Más antiguo') }}</strong>
                <svg class="blog-filter-chevron" :class="{ 'is-open': openMenu === 'sort' }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div v-if="openMenu === 'sort'" class="blog-dropdown-menu is-right" role="listbox">
                <button
                  type="button"
                  class="blog-dropdown-item"
                  :class="{ 'is-active': sortOrder === 'newest' }"
                  @click="sortOrder = 'newest'; openMenu = null"
                >
                  {{ isEn ? 'Latest' : 'Último' }}
                </button>
                <button
                  type="button"
                  class="blog-dropdown-item"
                  :class="{ 'is-active': sortOrder === 'oldest' }"
                  @click="sortOrder = 'oldest'; openMenu = null"
                >
                  {{ isEn ? 'Oldest' : 'Más antiguo' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <p class="blog-results-count">
          {{ filteredPosts.length }} {{ isEn ? (filteredPosts.length === 1 ? 'result' : 'results') : (filteredPosts.length === 1 ? 'resultado' : 'resultados') }}
        </p>

        <!-- SAP 4-COLUMN BLOG CARDS GRID -->
        <div class="sap-blog-grid">
          <article
            v-for="(post, idx) in filteredPosts"
            :key="post.slug"
            class="sap-blog-card"
          >
            <NuxtLink
              :to="localePath('/blog/' + post.slug + '/')"
              class="sap-blog-card-link"
            >
              <BlogCardCover :slug="post.slug" :index="idx" />

              <div class="sap-blog-card-body">
                <span class="sap-blog-card-tag">
                  {{ isEn ? post.category.en : post.category.es }}
                </span>

                <h2 class="sap-blog-card-title">
                  {{ isEn ? post.title.en : post.title.es }}
                </h2>

                <div class="sap-blog-card-meta">
                  <span class="sap-blog-card-author">{{ post.author.name }}</span>
                  <span class="sap-blog-card-date">
                    {{ isEn ? 'Published' : 'Publicado el' }} {{ formatDate(post.date) }}
                  </span>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blog-index-page {
  background: var(--bg);
  color: var(--text);
}

.blog-catalog-section {
  padding: clamp(44px, 5.5vw, 72px) 0 clamp(72px, 8vw, 104px);
}

.blog-page-heading {
  font-family: var(--font-display);
  font-size: clamp(32px, 3.6vw, 44px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.028em;
  color: var(--text);
  margin: 0 0 32px;
  text-align: left;
}

/* SAP Minimalist Filter & Sort Bar */
.blog-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.blog-toolbar-left,
.blog-toolbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.blog-filter-wrap {
  position: relative;
}

.blog-filter-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 2px;
  background: transparent;
  border: none;
  font-size: 14.5px;
  font-weight: 500;
  color: #223548;
  cursor: pointer;
  transition: color 0.2s ease;
}

.blog-filter-trigger:hover {
  color: var(--accent);
}

.blog-sort-prefix {
  color: var(--text-muted);
  font-weight: 400;
}

.blog-filter-trigger strong {
  font-weight: 600;
  color: var(--text);
}

.blog-filter-chevron {
  transition: transform 0.2s ease;
  color: #475569;
}

.blog-filter-chevron.is-open {
  transform: rotate(180deg);
}

.blog-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 210px;
  padding: 6px;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
  z-index: 30;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.blog-dropdown-menu.is-right {
  left: auto;
  right: 0;
}

.blog-dropdown-item {
  width: 100%;
  text-align: left;
  padding: 8px 12px;
  background: transparent;
  border: none;
  border-radius: 5px;
  font-size: 13.5px;
  font-weight: 500;
  color: #223548;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.blog-dropdown-item:hover {
  background: var(--bg-subtle);
  color: var(--accent);
}

.blog-dropdown-item.is-active {
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}

.blog-results-count {
  font-size: 13.5px;
  color: #354a5f;
  margin: 0 0 24px;
}

/* SAP 4-Column Card Grid */
.sap-blog-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 640px) {
  .sap-blog-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .sap-blog-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1360px) {
  .sap-blog-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.sap-blog-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
  display: flex;
  flex-direction: column;
}

.sap-blog-card:hover {
  transform: translateY(-3px);
  border-color: #d1d5db;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.1);
}

.sap-blog-card:hover :deep(.blog-cover-svg) {
  transform: scale(1.03);
}

.sap-blog-card-link {
  display: flex;
  flex-direction: column;
  flex: 1;
  text-decoration: none;
  color: inherit;
}

.sap-blog-card-body {
  padding: 20px 22px 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.sap-blog-card-tag {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
  margin-bottom: 10px;
}

.sap-blog-card-title {
  font-family: var(--font-display);
  font-size: 17.5px;
  font-weight: 700;
  line-height: 1.38;
  letter-spacing: -0.015em;
  color: var(--text);
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}

.sap-blog-card:hover .sap-blog-card-title {
  color: var(--accent);
}

.sap-blog-card-meta {
  margin-top: auto;
  padding-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.sap-blog-card-author {
  font-size: 13px;
  font-weight: 700;
  color: var(--text);
}

.sap-blog-card-date {
  font-size: 12.5px;
  color: #64748b;
}
</style>
