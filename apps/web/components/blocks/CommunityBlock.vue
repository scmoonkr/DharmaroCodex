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
  <section class="info-block community-block">
    <h2>{{ props.block.title }}</h2>
    <p>{{ props.block.description }}</p>
    <NuxtLink v-if="props.block.ctaLabel && props.block.ctaPath" :to="props.block.ctaPath" class="cta-link">
      {{ props.block.ctaLabel }}
    </NuxtLink>
  </section>
</template>

<style scoped>
.info-block {
  padding: 1.4rem;
  border: 1px solid #d8e0e8;
  border-radius: 1.1rem;
  background: #fff;
}

h2 {
  margin: 0 0 0.85rem;
  color: #122b47;
}

p {
  margin: 0;
  color: #415468;
}

.cta-link {
  display: inline-block;
  margin-top: 1rem;
  color: #1c4e82;
  font-weight: 700;
}
</style>