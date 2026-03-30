<script setup lang="ts">
import SiteFooter from "~/components/layout/SiteFooter.vue";
import SiteHeader from "~/components/layout/SiteHeader.vue";
import SiteTopBar from "~/components/layout/SiteTopBar.vue";

const { tenant, fetchTenant } = useTenant();
const { token, user, loadToken } = useAuth();

await useAsyncData("current-tenant", fetchTenant);

onMounted(async () => {
  await fetchTenant();
  loadToken();
});
</script>

<template>
  <div class="site-shell">
    <SiteTopBar :tenant="tenant" />
    <SiteHeader :tenant="tenant" :is-logged-in="Boolean(token)" :user-name="user?.nickname || ''" />

    <div class="site-content">
      <NuxtPage />
    </div>

    <SiteFooter :tenant="tenant" />
  </div>
</template>

<style>
html,
body,
#__nuxt,
#__nuxt *,
a,
button,
input,
select,
textarea,
label {
  cursor: default !important;
}
</style>

<style scoped>
.site-shell {
  min-height: 100vh;
  background: #f3f6f9;
}

.site-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1rem 0;
}
</style>

