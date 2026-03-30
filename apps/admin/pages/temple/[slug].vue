<script setup lang="ts">
import BlockForm from "~/components/BlockForm.vue";
import BlockList from "~/components/BlockList.vue";

type TempleBlock = {
  type: string;
  title: string;
  description?: string;
  items?: string[];
  ctaLabel?: string;
  ctaPath?: string;
};

type TempleResponse = {
  slug: string;
  name: string;
  template: string;
  blocks: TempleBlock[];
  access?: {
    role: string | null;
    canEditBlocks: boolean;
  };
};

function cloneBlocks(blocks: TempleBlock[] = []) {
  return blocks.map((block) => ({
    type: block.type,
    title: block.title,
    description: block.description ?? "",
    items: Array.isArray(block.items) ? [...block.items] : [],
    ctaLabel: block.ctaLabel ?? "",
    ctaPath: block.ctaPath ?? ""
  }));
}

function resolveMockUserId(tenantSlug: string) {
  if (tenantSlug === "sua") {
    return "suaAdmin";
  }

  if (tenantSlug === "happy") {
    return "happyManager";
  }

  return "superman";
}

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ""));
const currentTenantUrl = computed(() => `http://localhost:4000/api/tenant/current?slug=${slug.value}`);
const saveUrl = computed(() => `http://localhost:4000/api/temple/${slug.value}/blocks`);
const saving = ref(false);
const saveMessage = ref("");
const blocks = ref<TempleBlock[]>([]);
const requestHeaders = computed(() => ({
  "x-user-id": resolveMockUserId(slug.value)
}));

const { data: temple, refresh } = await useAsyncData(
  () => `admin-temple:${slug.value}`,
  () => $fetch<TempleResponse>(currentTenantUrl.value, {
    headers: requestHeaders.value
  })
);

watchEffect(() => {
  blocks.value = temple.value?.blocks ? cloneBlocks(temple.value.blocks) : [];
});

function addBlock(block: TempleBlock) {
  blocks.value.push(block);
}

function removeBlock(index: number) {
  blocks.value.splice(index, 1);
}

function moveBlock(from: number, to: number) {
  if (to < 0 || to >= blocks.value.length) {
    return;
  }

  const [item] = blocks.value.splice(from, 1);
  blocks.value.splice(to, 0, item);
}

async function saveBlocks() {
  saving.value = true;
  saveMessage.value = "";

  try {
    const updated = await $fetch<TempleResponse>(saveUrl.value, {
      method: "PUT",
      headers: requestHeaders.value,
      body: {
        blocks: blocks.value
      }
    });

    blocks.value = cloneBlocks(updated.blocks);
    await refresh();
    saveMessage.value = "저장되었습니다. 웹 홈페이지에 바로 반영됩니다.";
  } catch (error: any) {
    saveMessage.value = error?.data?.message ?? "저장 중 오류가 발생했습니다.";
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <main class="admin-page">
    <header class="page-header">
      <div>
        <h1>{{ temple?.name }} 홈페이지 블록 관리</h1>
        <p>Slug: {{ temple?.slug }}</p>
        <p>Template: {{ temple?.template }}</p>
        <p>Role: {{ temple?.access?.role ?? "none" }}</p>
      </div>

      <button type="button" @click="saveBlocks" :disabled="saving || temple?.access?.canEditBlocks === false">
        {{ saving ? "저장 중..." : "저장" }}
      </button>
    </header>

    <p v-if="saveMessage">{{ saveMessage }}</p>

    <div class="layout">
      <BlockList
        :blocks="blocks"
        @remove="removeBlock"
        @move-up="moveBlock($event, $event - 1)"
        @move-down="moveBlock($event, $event + 1)"
      />

      <BlockForm @add="addBlock" />
    </div>
  </main>
</template>

<style scoped>
.admin-page {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: start;
}

.layout {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1.4fr 1fr;
}

@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>