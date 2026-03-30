<script setup lang="ts">
definePageMeta({
  middleware: "tenant-page"
});

const route = useRoute();
const { tenant } = useTenant();

const currentPage = computed(() => {
  const pageSlug = String(route.params.page ?? "").toLowerCase();
  return tenant.value.pages.find((item) => item.slug === pageSlug);
});
</script>

<template>
  <main>
    <h1>{{ currentPage?.title }}</h1>
    <p>Tenant: {{ tenant.name }}</p>
    <p>{{ currentPage?.content }}</p>
  </main>
</template>