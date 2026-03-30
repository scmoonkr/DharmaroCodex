<script setup lang="ts">
const props = defineProps<{
  block: {
    title: string;
    description?: string;
    ctaLabel?: string;
    ctaPath?: string;
  };
}>();
</script>

<template>
  <section class="hero-block">
    <div class="hero-copy">
      <p class="eyebrow">공식 홈페이지</p>
      <h1>{{ props.block.title }}</h1>
      <p>{{ props.block.description }}</p>
      <NuxtLink v-if="props.block.ctaLabel && props.block.ctaPath" :to="props.block.ctaPath" class="cta-link">
        {{ props.block.ctaLabel }}
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.hero-block {
  min-height: 280px;
  padding: 2rem;
  border-radius: 1.5rem;
  background:
    linear-gradient(125deg, rgba(18, 55, 95, 0.96), rgba(31, 94, 145, 0.82)),
    linear-gradient(180deg, #dce7f2, #f8fbff);
  color: #fff;
  display: flex;
  align-items: flex-end;
}

.hero-copy {
  max-width: 640px;
}

.eyebrow {
  margin: 0 0 0.75rem;
  font-size: 0.82rem;
  letter-spacing: 0.08em;
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.15rem);
  line-height: 1.15;
}

p {
  margin: 0.9rem 0 0;
  color: rgba(255, 255, 255, 0.9);
}

.cta-link {
  display: inline-block;
  margin-top: 1.25rem;
  padding: 0.85rem 1.2rem;
  border-radius: 999px;
  background: #fff;
  color: #123258;
  font-weight: 700;
  text-decoration: none;
}
</style>