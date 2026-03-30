<script setup lang="ts">
const emit = defineEmits<{
  add: [block: {
    type: string;
    title: string;
    description?: string;
    items?: string[];
    ctaLabel?: string;
    ctaPath?: string;
  }];
}>();

const type = ref("Hero");
const title = ref("");
const description = ref("");
const itemsText = ref("");
const ctaLabel = ref("");
const ctaPath = ref("");

function submitForm() {
  if (!title.value.trim()) {
    return;
  }

  emit("add", {
    type: type.value,
    title: title.value.trim(),
    description: description.value.trim(),
    items: itemsText.value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
    ctaLabel: ctaLabel.value.trim(),
    ctaPath: ctaPath.value.trim()
  });

  title.value = "";
  description.value = "";
  itemsText.value = "";
  ctaLabel.value = "";
  ctaPath.value = "";
  type.value = "Hero";
}
</script>

<template>
  <section class="panel">
    <h2>블록 추가</h2>

    <form class="form-grid" @submit.prevent="submitForm">
      <label>
        타입
        <select v-model="type">
          <option>Hero</option>
          <option>Notice</option>
          <option>Schedule</option>
          <option>Community</option>
        </select>
      </label>

      <label>
        제목
        <input v-model="title" type="text" />
      </label>

      <label>
        설명
        <textarea v-model="description" rows="3" />
      </label>

      <label>
        리스트 항목
        <textarea v-model="itemsText" rows="4" placeholder="한 줄에 하나씩 입력" />
      </label>

      <label>
        CTA 라벨
        <input v-model="ctaLabel" type="text" />
      </label>

      <label>
        CTA 경로
        <input v-model="ctaPath" type="text" placeholder="/community/free" />
      </label>

      <button type="submit">블록 추가</button>
    </form>
  </section>
</template>

<style scoped>
.panel {
  padding: 1rem;
  border: 1px solid #d8d0c2;
  border-radius: 1rem;
  background: #fffdf9;
}

.form-grid {
  display: grid;
  gap: 0.75rem;
}

label {
  display: grid;
  gap: 0.35rem;
}
</style>