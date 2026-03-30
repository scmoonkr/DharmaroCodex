<script setup lang="ts">
const props = defineProps<{
  tenant: {
    menus: Array<{
      title: string;
      path?: string;
      description?: string;
      children?: Array<unknown>;
    }>;
  };
}>();

const quickMenus = computed(() => flattenMenus(props.tenant.menus).filter((menu) => menu.path).slice(0, 8));
</script>

<template>
  <section class="quick-menu">
    <div class="section-head">
      <h2>바로가기</h2>
      <p>주요 서비스를 빠르게 이동할 수 있습니다.</p>
    </div>

    <div class="quick-grid">
      <NuxtLink
        v-for="menu in quickMenus"
        :key="`${menu.title}-${getMenuLink(menu)}`"
        :to="getMenuLink(menu)"
        class="quick-card"
      >
        <strong>{{ menu.title }}</strong>
        <span>{{ menu.description || getMenuLink(menu) }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.quick-menu {
  display: grid;
  gap: 1rem;
}

.section-head h2 {
  margin: 0;
  font-size: 1.4rem;
  color: #112944;
}

.section-head p {
  margin: 0.35rem 0 0;
  color: #5d7085;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.9rem;
}

.quick-card {
  min-height: 104px;
  padding: 1rem;
  border: 1px solid #d8e0e8;
  border-radius: 1rem;
  background: #fff;
  display: grid;
  gap: 0.4rem;
  text-decoration: none;
  color: #12304e;
}

.quick-card span {
  color: #64788e;
  font-size: 0.92rem;
  line-height: 1.35;
}

@media (max-width: 900px) {
  .quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .quick-grid {
    grid-template-columns: 1fr;
  }
}
</style>
