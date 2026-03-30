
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

interface _GlobalComponents {
  BlocksCommunityBlock: typeof import("../../components/blocks/CommunityBlock.vue")['default']
  BlocksHeroBlock: typeof import("../../components/blocks/HeroBlock.vue")['default']
  BlocksNoticeBlock: typeof import("../../components/blocks/NoticeBlock.vue")['default']
  BlocksScheduleBlock: typeof import("../../components/blocks/ScheduleBlock.vue")['default']
  LayoutNavMenuItem: typeof import("../../components/layout/NavMenuItem.vue")['default']
  LayoutQuickMenuGrid: typeof import("../../components/layout/QuickMenuGrid.vue")['default']
  LayoutSiteFooter: typeof import("../../components/layout/SiteFooter.vue")['default']
  LayoutSiteHeader: typeof import("../../components/layout/SiteHeader.vue")['default']
  LayoutSiteTopBar: typeof import("../../components/layout/SiteTopBar.vue")['default']
  TemplatesDefaultTemplate: typeof import("../../components/templates/DefaultTemplate.vue")['default']
  NuxtWelcome: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtImg: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyBlocksCommunityBlock: LazyComponent<typeof import("../../components/blocks/CommunityBlock.vue")['default']>
  LazyBlocksHeroBlock: LazyComponent<typeof import("../../components/blocks/HeroBlock.vue")['default']>
  LazyBlocksNoticeBlock: LazyComponent<typeof import("../../components/blocks/NoticeBlock.vue")['default']>
  LazyBlocksScheduleBlock: LazyComponent<typeof import("../../components/blocks/ScheduleBlock.vue")['default']>
  LazyLayoutNavMenuItem: LazyComponent<typeof import("../../components/layout/NavMenuItem.vue")['default']>
  LazyLayoutQuickMenuGrid: LazyComponent<typeof import("../../components/layout/QuickMenuGrid.vue")['default']>
  LazyLayoutSiteFooter: LazyComponent<typeof import("../../components/layout/SiteFooter.vue")['default']>
  LazyLayoutSiteHeader: LazyComponent<typeof import("../../components/layout/SiteHeader.vue")['default']>
  LazyLayoutSiteTopBar: LazyComponent<typeof import("../../components/layout/SiteTopBar.vue")['default']>
  LazyTemplatesDefaultTemplate: LazyComponent<typeof import("../../components/templates/DefaultTemplate.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@3.21.2_@parcel+watcher_b09ec67823b7d804e73348108a3bb69e/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
