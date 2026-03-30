<script setup lang="ts">
const props = defineProps<{
  blocks: Array<{
    type: string;
    title: string;
    description?: string;
    items?: string[];
    ctaLabel?: string;
    ctaPath?: string;
  }>;
}>();

const emit = defineEmits<{
  moveUp: [index: number];
  moveDown: [index: number];
  remove: [index: number];
}>();
</script>

<template>
  <section class="panel">
    <h2>블록 목록</h2>
    <p v-if="!props.blocks.length">등록된 블록이 없습니다.</p>

    <ul v-else class="block-list">
      <li v-for="(block, index) in props.blocks" :key="`${block.type}-${index}`" class="block-item">
        <div>
          <strong>{{ index + 1 }}. {{ block.type }}</strong>
          <p>{{ block.title }}</p>
          <small v-if="block.description">{{ block.description }}</small>
        </div>

        <div class="actions">
          <button type="button" @click="emit('moveUp', index)" :disabled="index === 0">위로</button>
          <button type="button" @click="emit('moveDown', index)" :disabled="index === props.blocks.length - 1">아래로</button>
          <button type="button" @click="emit('remove', index)">삭제</button>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.panel {
  padding: 1rem;
  border: 1px solid #d8d0c2;
  border-radius: 1rem;
  background: #fffdf9;
}

.block-list {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}

.block-item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border-radius: 0.85rem;
  background: #f5efe5;
}

.actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
</style>