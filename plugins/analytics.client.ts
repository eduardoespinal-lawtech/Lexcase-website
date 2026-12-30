export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const config = useRuntimeConfig()
  const googleTagId = (config.public.googleTagId || '').trim()
  const googleAdsId = (config.public.googleAdsId || '').trim()
  const metaPixelId = (config.public.metaPixelId || '').trim()
  const clarityId = (config.public.clarityId || '').trim()

  let googleTagInitialized = false
  let optionalTrackersInitialized = false

  // 1. Initialize Google Tag (GA4 + Google Ads) immediately using Google Consent Mode v2
  //    so Google Ads can verify AW-11517925351 and record cookieless conversion pings
  //    even before banner interaction, while upgrading to full cookies on consent.
  const initGoogleTag = (hasConsent: boolean) => {
    if (googleTagInitialized || (!googleTagId && !googleAdsId)) return
    googleTagInitialized = true

    const primaryTagId = googleTagId || googleAdsId
    ;(window as any).dataLayer = (window as any).dataLayer || []
    function gtag(..._args: any[]) {
      ;(window as any).dataLayer.push(arguments)
    }
    ;(window as any).gtag = gtag

    const state = hasConsent ? 'granted' : 'denied'
    gtag('consent', 'default', {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
      wait_for_update: 500
    })
    gtag('set', 'url_passthrough', true)

    if (!document.getElementById('google-tag-script')) {
      const script = document.createElement('script')
      script.id = 'google-tag-script'
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`
      document.head.appendChild(script)
    }

    gtag('js', new Date())
    if (googleTagId) {
      gtag('config', googleTagId, {
        send_page_view: false
      })
      gtag('event', 'page_view', {
        page_path: window.location.pathname + window.location.search,
        page_location: window.location.href,
        page_title: document.title
      })
    }
    if (googleAdsId) {
      gtag('config', googleAdsId)
    }
  }

  const initAnalytics = () => {
    if (!googleTagInitialized) {
      initGoogleTag(true)
    } else if ((window as any).gtag) {
      ;(window as any).gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted'
      })
    }

    if (optionalTrackersInitialized) return
    optionalTrackersInitialized = true

    // 2. Initialize Meta Pixel (Facebook / Instagram)
    if (metaPixelId && !document.getElementById('meta-pixel-script')) {
      ;(function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
        }
        if (!f._fbq) f._fbq = n
        n.push = n
        n.loaded = !0
        n.version = '2.0'
        n.queue = []
        t = b.createElement(e)
        t.async = !0
        t.id = 'meta-pixel-script'
        t.src = v
        s = b.getElementsByTagName(e)[0]
        s.parentNode.insertBefore(t, s)
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')

      if ((window as any).fbq) {
        ;(window as any).fbq('init', metaPixelId)
        ;(window as any).fbq('track', 'PageView')
      }
    }

    // 3. Initialize Microsoft Clarity
    if (clarityId && !document.getElementById('ms-clarity-script')) {
      ;(function (c: any, l: any, a: any, r: any, i: any, t?: any, y?: any) {
        c[a] =
          c[a] ||
          function () {
            ;(c[a].q = c[a].q || []).push(arguments)
          }
        t = l.createElement(r)
        t.async = 1
        t.id = 'ms-clarity-script'
        t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(i)
        y = l.getElementsByTagName(r)[0]
        y.parentNode.insertBefore(t, y)
      })(window, document, 'clarity', 'script', clarityId)

      if ((window as any).clarity) {
        ;(window as any).clarity('consent', true)
      }
    }
  }

  // Permitir la inicialización dinámica cuando el usuario dé su consentimiento en el banner o modal
  ;(window as any).__initLexbellAnalytics = initAnalytics

  // Verificar consentimiento guardado según normativa UE (RGPD / Directiva ePrivacy)
  const { init, consent } = useCookieConsent()
  init()

  const hasAnalyticsConsent = consent.value?.analytics === true
  initGoogleTag(hasAnalyticsConsent)

  if (hasAnalyticsConsent) {
    initAnalytics()
  }

  // Registrar vistas de página en navegación SPA de Nuxt para GA4
  const router = useRouter()
  router.afterEach((to) => {
    if (googleTagInitialized && googleTagId && (window as any).gtag) {
      nextTick(() => {
        ;(window as any).gtag('event', 'page_view', {
          page_path: to.fullPath,
          page_location: window.location.href,
          page_title: document.title
        })
      })
    }
  })
})
