<script setup lang="ts">
import DefaultTemplate from "~/components/templates/DefaultTemplate.vue";

const { tenant } = useTenant();

const templateComponents = {
  portal: DefaultTemplate,
  "temple-classic": DefaultTemplate,
  "temple-community": DefaultTemplate
} as const;

const currentTemplate = computed(() => {
  return templateComponents[tenant.value.template as keyof typeof templateComponents] ?? DefaultTemplate;
});
</script>

<template>
  <component :is="currentTemplate" :tenant="tenant" />
</template>