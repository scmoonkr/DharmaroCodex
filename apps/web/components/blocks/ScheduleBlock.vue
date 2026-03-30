<script setup lang="ts">
const props = defineProps<{
  block: {
    title: string;
    items?: string[];
  };
}>();
</script>

<template>
  <section class="info-block schedule-block">
    <div class="block-head">
      <h2>{{ props.block.title }}</h2>
      <NuxtLink to="/schedule">일정 보기</NuxtLink>
    </div>
    <ul>
      <li v-for="item in props.block.items ?? []" :key="item">{{ item }}</li>
    </ul>
  </section>
</template>

<style scoped>
.info-block {
  padding: 1.4rem;
  border: 1px solid #d8e0e8;
  border-radius: 1.1rem;
  background: #fff;
}

.block-head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
}

h2 {
  margin: 0 0 0.8rem;
  color: #122b47;
}

ul {
  margin: 0;
  padding-left: 1.1rem;
  display: grid;
  gap: 0.65rem;
  color: #415468;
}
</style>