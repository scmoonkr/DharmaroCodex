import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = "community-category" | "schedule-feature" | "tenant-page"
declare module 'nuxt/app' {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}