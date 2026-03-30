<script setup lang="ts">
import HeroBlock from "~/components/blocks/HeroBlock.vue";
import NoticeBlock from "~/components/blocks/NoticeBlock.vue";
import ScheduleBlock from "~/components/blocks/ScheduleBlock.vue";
import CommunityBlock from "~/components/blocks/CommunityBlock.vue";
import QuickMenuGrid from "~/components/layout/QuickMenuGrid.vue";

const props = defineProps<{
  tenant: {
    logo: string;
    slug: string;
    name: string;
    template: string;
    menus: Array<{
      title: string;
      path?: string;
      description?: string;
      children?: Array<unknown>;
    }>;
    blocks: Array<{
      type: "Hero" | "Notice" | "Schedule" | "Community";
      title: string;
      description?: string;
      items?: string[];
      ctaLabel?: string;
      ctaPath?: string;
    }>;
  };
}>();

const blockComponents = {
  Notice: NoticeBlock,
  Schedule: ScheduleBlock,
  Community: CommunityBlock
} as const;

const heroBlock = computed(() => {
  return props.tenant.blocks.find((block) => block.type === "Hero") ?? {
    type: "Hero",
    title: props.tenant.name,
    description: "사찰 소개와 주요 서비스를 한눈에 살펴보세요.",
    ctaLabel: "바로가기",
    ctaPath: getMenuLink(props.tenant.menus[0])
  };
});

const contentBlocks = computed(() => {
  return props.tenant.blocks.filter((block) => block.type !== "Hero");
});

const templateClass = computed(() => `template-${props.tenant.template}`);
</script>

<template>
  <main class="home-page" :class="templateClass">
    <HeroBlock :block="heroBlock" />
    <QuickMenuGrid :tenant="props.tenant" />

    <section class="content-area">
      <div class="section-head">
        <h2>주요 안내</h2>
        <p>{{ props.tenant.name }}의 최신 정보와 주요 서비스를 모았습니다.</p>
      </div>

      <div class="content-grid">
        <component
          :is="blockComponents[block.type]"
          v-for="(block, index) in contentBlocks"
          :key="`${block.type}-${index}`"
          :block="block"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  display: grid;
  gap: 1.5rem;
}

.content-area {
  display: grid;
  gap: 1rem;
}

.section-head h2 {
  margin: 0;
  font-size: 1.45rem;
  color: #122b47;
}

.section-head p {
  margin: 0.35rem 0 0;
  color: #64788e;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.template-temple-classic .content-grid {
  grid-template-columns: 1.2fr 1fr 1fr;
}

.template-temple-community .content-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 960px) {
  .content-grid,
  .template-temple-classic .content-grid,
  .template-temple-community .content-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .content-grid,
  .template-temple-classic .content-grid,
  .template-temple-community .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
