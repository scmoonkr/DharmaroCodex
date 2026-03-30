<script setup lang="ts">
definePageMeta({
  middleware: "community-category"
});

const route = useRoute();
const { tenant } = useTenant();
const { fetchPosts } = useTenantPosts();

const categorySlug = computed(() => String(route.params.category ?? "").toLowerCase());
const currentCategory = computed(() => {
  return tenant.value.categories.find((item) => item.slug === categorySlug.value);
});

const { data: posts } = await useAsyncData(
  () => `community-posts:${categorySlug.value}`,
  () => fetchPosts(categorySlug.value),
  {
    watch: [categorySlug]
  }
);
</script>

<template>
  <main>
    <h1>{{ currentCategory?.name }}</h1>
    <p>Tenant: {{ tenant.name }}</p>
    <p>Category Slug: {{ currentCategory?.slug }}</p>

    <section>
      <h2>게시글 목록</h2>
      <ul v-if="posts?.length">
        <li v-for="post in posts" :key="`${post.createdAt}-${post.title}`">
          <article>
            <h3>{{ post.title }}</h3>
            <p>{{ post.content }}</p>
            <small>{{ post.createdAt }}</small>
          </article>
        </li>
      </ul>
      <p v-else>등록된 게시글이 없습니다.</p>
    </section>
  </main>
</template>