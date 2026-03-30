
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const BlocksCommunityBlock: typeof import("../components/blocks/CommunityBlock.vue")['default']
export const BlocksHeroBlock: typeof import("../components/blocks/HeroBlock.vue")['default']
export const BlocksNoticeBlock: typeof import("../components/blocks/NoticeBlock.vue")['default']
export const BlocksScheduleBlock: typeof import("../components/blocks/ScheduleBlock.vue")['default']
export const LayoutNavMenuItem: typeof import("../components/layout/NavMenuItem.vue")['default']
export const LayoutQuickMenuGrid: typeof import("../components/layout/QuickMenuGrid.vue")['default']
export const LayoutSiteFooter: typeof import("../components/layout/SiteFooter.vue")['default']
export const LayoutSiteHeader: typeof import("../components/layout/SiteHeader.vue")['default']
export const LayoutSiteTopBar: typeof import("../components/layout/SiteTopBar.vue")['default']
export const TemplatesDefaultTemplate: typeof import("../components/templates/DefaultTemplate.vue")['default']
export const NuxtWelcome: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyBlocksCommunityBlock: LazyComponent<typeof import("../components/blocks/CommunityBlock.vue")['default']>
export const LazyBlocksHeroBlock: LazyComponent<typeof import("../components/blocks/HeroBlock.vue")['default']>
export const LazyBlocksNoticeBlock: LazyComponent<typeof import("../components/blocks/NoticeBlock.vue")['default']>
export const LazyBlocksScheduleBlock: LazyComponent<typeof import("../components/blocks/ScheduleBlock.vue")['default']>
export const LazyLayoutNavMenuItem: LazyComponent<typeof import("../components/layout/NavMenuItem.vue")['default']>
export const LazyLayoutQuickMenuGrid: LazyComponent<typeof import("../components/layout/QuickMenuGrid.vue")['default']>
export const LazyLayoutSiteFooter: LazyComponent<typeof import("../components/layout/SiteFooter.vue")['default']>
export const LazyLayoutSiteHeader: LazyComponent<typeof import("../components/layout/SiteHeader.vue")['default']>
export const LazyLayoutSiteTopBar: LazyComponent<typeof import("../components/layout/SiteTopBar.vue")['default']>
export const LazyTemplatesDefaultTemplate: LazyComponent<typeof import("../components/templates/DefaultTemplate.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
