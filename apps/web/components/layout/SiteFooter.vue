<script setup lang="ts">
const props = defineProps<{
  tenant: {
    name: string;
  };
}>();
</script>

<template>
  <footer class="site-footer">
    <div class="inner">
      <strong>{{ props.tenant.name }}</strong>
      <p>다중 사찰 운영에 대응하는 공통 웹 플랫폼 레이아웃입니다.</p>
      <p>Copyright © Dharmaro. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 3rem;
  background: #2a313b;
  color: #dbe3eb;
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  display: grid;
  gap: 0.45rem;
}
</style>