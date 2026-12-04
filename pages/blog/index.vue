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
const selectedCategory = ref<string>('all')

// Reset category filter if language toggles
watch(() => locale.value, () => {
  selectedCategory.value = 'all'
})

const categories = computed(() => {
  const cats = Array.from(new Set(blogPosts.map((p) => (isEn.value ? p.category.en : p.category.es))))
  return ['all', ...cats]
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'all') return blogPosts
  return blogPosts.filter((p) => {
    const cat = isEn.value ? p.category.en : p.category.es
    return cat === selectedCategory.value
  })
})

const featuredPost = computed<BlogPost | undefined>(() => {
  return filteredPosts.value[0]
})

const otherPosts = computed<BlogPost[]>(() => {
  return filteredPosts.value.slice(1)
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
</script>

<template>
  <div class="blog-index-page">
    <!-- HERO HEADER -->
    <section class="section pb-8">
      <div class="apple-wrap text-center">
        <span class="eyebrow">
          {{ isEn ? 'LEGALTECH & PRACTICE' : 'RECURSOS LEGALTECH' }}
        </span>
        <h1 class="blog-hero-title mt-2">{{ t('blog.title') }}</h1>
        <p class="subtitle mt-3 mx-auto" style="max-width: 640px;">
          {{ t('blog.subtitle') }}
        </p>

        <!-- Category Filter Tabs -->
        <div class="category-tabs mt-8">
          <button
            v-for="cat in categories"
            :key="cat"
            class="cat-pill"
            :class="{ active: selectedCategory === cat }"
            @click="selectedCategory = cat"
          >
            {{ cat === 'all' ? t('blog.allCategories') : cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- MAIN CONTENT -->
    <section class="pb-24">
      <div class="apple-wrap-wide">
        <!-- FEATURED POST CARD (ESTILO EDITORIAL BIG TECH SIN IMÁGENES) -->
        <div v-if="featuredPost" class="featured-card-wrapper mb-10">
          <NuxtLink
            :to="localePath('/blog/' + featuredPost.slug + '/')"
            class="featured-card group"
          >
            <div class="featured-card-body">
              <div class="post-meta-row">
                <span class="featured-pill">
                  {{ isEn ? 'Featured' : 'Destacado' }}
                </span>
                <span class="post-cat-badge">
                  {{ isEn ? featuredPost.category.en : featuredPost.category.es }}
                </span>
                <span class="post-dot">·</span>
                <span class="post-date">{{ formatDate(featuredPost.date) }}</span>
                <span class="post-dot">·</span>
                <span class="post-readtime">
                  {{ isEn ? featuredPost.readTime.en : featuredPost.readTime.es }}
                </span>
              </div>

              <h2 class="featured-title group-hover:text-blue-600 transition-colors">
                {{ isEn ? featuredPost.title.en : featuredPost.title.es }}
              </h2>

              <p class="featured-desc">
                {{ isEn ? featuredPost.description.en : featuredPost.description.es }}
              </p>

              <div class="featured-footer">
                <div class="author-block">
                  <span class="author-name">{{ featuredPost.author.name }}</span>
                  <span class="author-sep">·</span>
                  <span class="author-role">
                    {{ isEn ? featuredPost.author.role.en : featuredPost.author.role.es }}
                  </span>
                </div>

                <span class="read-link">
                  {{ t('blog.readArticle') }}
                  <svg class="w-4 h-4 ml-1.5 inline-block transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- POSTS GRID (EDITORIAL BIG TECH SIN IMÁGENES) -->
        <div v-if="otherPosts.length > 0" class="posts-grid">
          <article
            v-for="post in otherPosts"
            :key="post.slug"
            class="post-card group"
          >
            <NuxtLink
              :to="localePath('/blog/' + post.slug + '/')"
              class="post-card-inner"
            >
              <div class="post-card-content">
                <div class="post-meta-row mb-4">
                  <span class="post-cat-badge">
                    {{ isEn ? post.category.en : post.category.es }}
                  </span>
                  <span class="post-dot">·</span>
                  <span class="post-date">{{ formatDate(post.date) }}</span>
                  <span class="post-dot">·</span>
                  <span class="post-readtime">
                    {{ isEn ? post.readTime.en : post.readTime.es }}
                  </span>
                </div>

                <h3 class="post-title group-hover:text-blue-600 transition-colors">
                  {{ isEn ? post.title.en : post.title.es }}
                </h3>

                <p class="post-desc">
                  {{ isEn ? post.description.en : post.description.es }}
                </p>

                <div class="post-footer-row mt-auto pt-5">
                  <span class="post-author-name">{{ post.author.name }}</span>
                  <span class="read-link-sm">
                    {{ t('blog.readArticle') }}
                    <svg class="w-3.5 h-3.5 ml-1 inline-block transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </NuxtLink>
          </article>
        </div>

        <!-- BLOG CTA BLOCK -->
        <div class="blog-cta-box mt-14">
          <div class="blog-cta-copy">
            <span class="eyebrow">{{ isEn ? 'FREE DESKTOP APP' : 'SOFTWARE GRATUITO' }}</span>
            <h2 class="blog-cta-heading">
              {{ isEn ? 'Organize your cases and court deadlines offline' : 'Lleva tus expedientes y plazos sin depender de la nube' }}
            </h2>
            <p class="blog-cta-text">
              {{ isEn
                ? 'Start free with up to 50 active cases on Mac or Windows, or try our free court deadline calculator.'
                : 'Empieza gratis hasta 50 expedientes en Mac o Windows, o usa nuestra calculadora gratuita de plazos procesales.' }}
            </p>
            <div class="mt-4">
              <NuxtLink :to="localePath('calculadora-plazos')" class="blog-tool-link">
                {{ isEn ? 'Open Deadline Calculator →' : 'Abrir Calculadora de Plazos →' }}
              </NuxtLink>
            </div>
          </div>
          <div class="blog-cta-actions">
            <AppDownload center />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blog-index-page {
  background: var(--bg);
}

.blog-hero-title {
  font-size: clamp(28px, 3.2vw, 40px);
  line-height: 1.16;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--text);
  text-wrap: balance;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.cat-pill {
  padding: 8px 18px;
  font-size: 13.5px;
  font-weight: 500;
  border-radius: 9999px;
  background: var(--bg-elevated);
  color: var(--text-muted);
  border: 1px solid var(--border);
  transition: all 0.2s ease;
  cursor: pointer;
}

.cat-pill:hover {
  border-color: var(--border-dark);
  color: var(--text);
}

.cat-pill.active {
  background: var(--brand-black);
  color: var(--bg);
  border-color: transparent;
}

/* Featured Card (Estilo Editorial con Portada Dividida) */
.featured-card-wrapper {
  background: var(--bg);
}

/* Featured Editorial Card (Big Tech Sin Imágenes) */
.featured-card {
  display: block;
  text-decoration: none;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.featured-card:hover {
  border-color: var(--border-dark);
  box-shadow: 0 14px 32px -12px rgba(15, 23, 42, 0.08);
  transform: translateY(-2px);
}

:root.dark .featured-card:hover {
  box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.45);
}

.featured-pill {
  background: #0066cc;
  color: #ffffff;
  padding: 3px 9px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.featured-card-body {
  padding: clamp(28px, 4vw, 44px);
  display: flex;
  flex-direction: column;
}

.post-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13px;
  color: var(--text-light);
}

.post-cat-badge {
  background: var(--accent-soft);
  color: var(--accent);
  padding: 3px 9px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.post-dot {
  color: var(--border-dark);
}

.featured-title {
  font-size: clamp(24px, 2.8vw, 34px);
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--text);
  margin-top: 16px;
  margin-bottom: 14px;
  max-width: 820px;
  text-wrap: balance;
}

.featured-desc {
  font-size: clamp(15px, 1.3vw, 17px);
  line-height: 1.65;
  color: var(--text-muted);
  max-width: 780px;
  margin-bottom: 28px;
  text-wrap: pretty;
}

.featured-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.author-block {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.author-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text);
}

.author-sep {
  color: var(--border-dark);
}

.author-role {
  font-size: 13px;
  color: var(--text-light);
}

.read-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
}

/* Posts Grid (Editorial Big Tech Sin Imágenes) */
.posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 768px) {
  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.post-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s ease, box-shadow 0.25s ease, transform 0.25s ease;
}

.post-card:hover {
  transform: translateY(-2px);
  border-color: var(--border-dark);
  box-shadow: 0 12px 28px -10px rgba(15, 23, 42, 0.08);
}

:root.dark .post-card:hover {
  box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.45);
}

.post-card-inner {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.post-card-content {
  padding: 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.post-author-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-light);
}

.post-title {
  font-size: 20px;
  line-height: 1.32;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  margin-bottom: 10px;
  text-wrap: balance;
}

.post-desc {
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-muted);
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.post-footer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--border);
  padding-top: 16px;
}

.read-link-sm {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
}

/* Blog CTA Box */
.blog-cta-box {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: clamp(28px, 4vw, 44px);
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
}

@media (min-width: 860px) {
  .blog-cta-box {
    grid-template-columns: 1.25fr 1fr;
    gap: 36px;
  }
}

.blog-cta-heading {
  font-size: clamp(22px, 2.6vw, 30px);
  font-weight: 800;
  color: var(--text);
  letter-spacing: -0.025em;
  line-height: 1.2;
  margin: 0 0 10px;
  text-wrap: balance;
}

.blog-cta-text {
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-muted);
  margin: 0;
  text-wrap: pretty;
}

.blog-tool-link {
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}

.blog-tool-link:hover {
  text-decoration: underline;
}

.blog-cta-actions {
  display: flex;
  justify-content: center;
}
</style>
