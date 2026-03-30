<script setup lang="ts">
const props = defineProps<{
  tenant: {
    name: string;
    token?: string | null;
  };
}>();
</script>

<template>
  <div class="top-bar">
    <div class="inner">
      <p>{{ props.tenant.name }} 공식 홈페이지</p>
      <p>국민과 함께하는 열린 정보 서비스</p>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  background: #183153;
  color: #eef3f8;
  font-size: 0.9rem;
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.55rem 1rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

@media (max-width: 768px) {
  .inner {
    flex-direction: column;
    gap: 0.25rem;
  }
}
</style>