<script setup lang="ts">
const props = defineProps<{
  item: {
    title: string;
    path?: string;
    description?: string;
    children?: Array<{
      title: string;
      path?: string;
      description?: string;
      children?: unknown[];
    }>;
  };
  depth?: number;
}>();

const depth = computed(() => props.depth ?? 0);
const hasChildren = computed(() => Boolean(props.item.children?.length));
const itemLink = computed(() => getMenuLink(props.item));
</script>

<template>
  <div class="menu-item" :class="[`depth-${depth}`, { branch: hasChildren }]">
    <NuxtLink :to="itemLink" class="menu-link" :title="props.item.description || ''">
      <span class="menu-title-row">
        <span class="menu-title">{{ props.item.title }}</span>
        <span v-if="hasChildren" class="menu-arrow">&gt;</span>
      </span>
      <span v-if="props.item.description" class="menu-tooltip" role="tooltip">
        {{ props.item.description }}
      </span>
    </NuxtLink>

    <div v-if="hasChildren" class="menu-children">
      <NavMenuItem
        v-for="child in props.item.children"
        :key="`${child.title}-${getMenuLink(child)}`"
        :item="child"
        :depth="depth + 1"
      />
    </div>
  </div>
</template>

<style scoped>
.menu-item {
  position: relative;
}

.menu-link {
  position: relative;
  display: flex;
  align-items: center;
  color: #17304f;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
  cursor: default !important;
}

.menu-title-row {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.menu-title {
  font-weight: 700;
}

.menu-arrow {
  font-size: 0.9rem;
  color: #5f7389;
  transition: color 0.15s ease;
}

.menu-tooltip {
  position: absolute;
  top: 50%;
  left: calc(100% + 0.75rem);
  transform: translateY(-50%);
  min-width: 180px;
  max-width: 260px;
  padding: 0.45rem 0.65rem;
  border-radius: 0.65rem;
  background: rgba(12, 24, 40, 0.92);
  color: #fff;
  font-size: 0.78rem;
  line-height: 1.4;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.15s ease;
  white-space: normal;
  z-index: 40;
}

.menu-link:hover .menu-tooltip,
.menu-link:focus-visible .menu-tooltip,
.menu-item:hover > .menu-link .menu-tooltip,
.menu-item:focus-within > .menu-link .menu-tooltip {
  opacity: 1;
  visibility: visible;
}

.menu-children {
  display: none;
  z-index: 30;
}

.menu-item.branch:hover > .menu-children,
.menu-item.branch:focus-within > .menu-children,
.menu-link:hover + .menu-children {
  display: block;
}

.depth-0 > .menu-link {
  min-height: 54px;
  justify-content: flex-start;
  padding: 0 0.65rem;
  border-radius: 0.65rem;
}

.depth-0 > .menu-link:hover,
.depth-0 > .menu-link:focus-visible,
.depth-0.branch:hover > .menu-link,
.depth-0.branch:focus-within > .menu-link {
  color: #0f3d6f;
  background: #edf4fb;
}

.depth-0 > .menu-children {
  position: absolute;
  top: calc(100% - 1px);
  left: 0;
  min-width: 280px;
  padding: 0.65rem 0;
  border: 1px solid #d7dde4;
  background: #fff;
  box-shadow: 0 12px 28px rgba(16, 35, 63, 0.08);
}

.depth-1,
.depth-2,
.depth-3,
.depth-4 {
  padding: 0 1rem;
}

.depth-1 > .menu-link,
.depth-2 > .menu-link,
.depth-3 > .menu-link,
.depth-4 > .menu-link {
  min-height: 42px;
  justify-content: flex-start;
  padding: 0.7rem 0.75rem;
  border-radius: 0.65rem;
}

.depth-1 > .menu-link:hover,
.depth-1 > .menu-link:focus-visible,
.depth-1.branch:hover > .menu-link,
.depth-1.branch:focus-within > .menu-link,
.depth-2 > .menu-link:hover,
.depth-2 > .menu-link:focus-visible,
.depth-2.branch:hover > .menu-link,
.depth-2.branch:focus-within > .menu-link,
.depth-3 > .menu-link:hover,
.depth-3 > .menu-link:focus-visible,
.depth-3.branch:hover > .menu-link,
.depth-3.branch:focus-within > .menu-link,
.depth-4 > .menu-link:hover,
.depth-4 > .menu-link:focus-visible,
.depth-4.branch:hover > .menu-link,
.depth-4.branch:focus-within > .menu-link {
  background: #edf4fb;
  color: #0d3e72;
}

.depth-1 > .menu-link:hover .menu-arrow,
.depth-1.branch:hover > .menu-link .menu-arrow,
.depth-2 > .menu-link:hover .menu-arrow,
.depth-2.branch:hover > .menu-link .menu-arrow,
.depth-3 > .menu-link:hover .menu-arrow,
.depth-3.branch:hover > .menu-link .menu-arrow,
.depth-4 > .menu-link:hover .menu-arrow,
.depth-4.branch:hover > .menu-link .menu-arrow,
.depth-0 > .menu-link:hover .menu-arrow,
.depth-0.branch:hover > .menu-link .menu-arrow {
  color: #0d3e72;
}

.depth-1 > .menu-children,
.depth-2 > .menu-children,
.depth-3 > .menu-children,
.depth-4 > .menu-children {
  position: absolute;
  top: -0.65rem;
  left: calc(100% - 0.25rem);
  min-width: 260px;
  padding: 0.65rem 0;
  border: 1px solid #d7dde4;
  background: #fff;
  box-shadow: 0 12px 28px rgba(16, 35, 63, 0.08);
}

@media (max-width: 768px) {
  .menu-link {
    white-space: normal;
  }

  .menu-tooltip {
    display: none;
  }

  .depth-0 > .menu-link {
    min-height: auto;
    padding: 0.95rem 0.75rem;
    border-bottom: 1px solid #eef2f6;
    border-radius: 0;
  }

  .depth-0 > .menu-children,
  .depth-1 > .menu-children,
  .depth-2 > .menu-children,
  .depth-3 > .menu-children,
  .depth-4 > .menu-children {
    position: static;
    display: block;
    min-width: 0;
    padding: 0;
    border: 0;
    box-shadow: none;
  }

  .depth-1,
  .depth-2,
  .depth-3,
  .depth-4 {
    padding: 0;
  }

  .depth-1 > .menu-link {
    min-height: auto;
    padding: 0.7rem 0.75rem 0.7rem 1.75rem;
    border-bottom: 1px solid #f2f4f7;
    border-radius: 0;
  }

  .depth-2 > .menu-link {
    min-height: auto;
    padding: 0.7rem 0.75rem 0.7rem 2.75rem;
    border-bottom: 1px solid #f2f4f7;
    border-radius: 0;
  }

  .depth-3 > .menu-link,
  .depth-4 > .menu-link {
    min-height: auto;
    padding: 0.7rem 0.75rem 0.7rem 3.75rem;
    border-bottom: 1px solid #f2f4f7;
    border-radius: 0;
  }
}
</style>

