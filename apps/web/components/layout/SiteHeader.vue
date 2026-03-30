<script setup lang="ts">
import NavMenuItem from "~/components/layout/NavMenuItem.vue";

const props = defineProps<{
  tenant: {
    logo: string;
    name: string;
    menus: Array<{
      title: string;
      path?: string;
      description?: string;
      children?: Array<unknown>;
    }>;
  };
  isLoggedIn: boolean;
  userName: string;
}>();

const mobileOpen = ref(false);
const { clearToken } = useAuth();
const router = useRouter();

function toggleMobileMenu() {
  mobileOpen.value = !mobileOpen.value;
}

async function logout() {
  clearToken();
  await router.push("/");
}
</script>

<template>
  <header class="site-header">
    <div class="inner header-main">
      <div class="header-left">
        <NuxtLink to="/" class="brand">
          <span class="logo-mark">{{ props.tenant.logo }}</span>
          <span class="brand-text">{{ props.tenant.name }}</span>
        </NuxtLink>

        <nav class="desktop-nav" aria-label="주요 메뉴">
          <NavMenuItem
            v-for="menu in props.tenant.menus"
            :key="`${menu.title}-${getMenuLink(menu)}`"
            :item="menu"
          />
        </nav>
      </div>

      <div class="header-tools">
        <NuxtLink v-if="!props.isLoggedIn" to="/auth/login" class="auth-link">로그인</NuxtLink>

        <div v-else class="account-menu">
          <button type="button" class="account-trigger">
            {{ props.userName || '사용자' }}
          </button>

          <div class="account-dropdown-wrap">
            <div class="account-dropdown">
              <NuxtLink to="/mypage" class="account-item">마이페이지</NuxtLink>
              <button type="button" class="account-item account-action" @click="logout">로그아웃</button>
            </div>
          </div>
        </div>

        <button type="button" class="menu-toggle" @click="toggleMobileMenu" :aria-label="mobileOpen ? '메뉴 닫기' : '메뉴 열기'">
          <span v-if="!mobileOpen" class="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
          <span v-else class="close-icon">×</span>
        </button>
      </div>
    </div>

    <nav class="mobile-nav" :class="{ open: mobileOpen }" aria-label="모바일 메뉴">
      <div class="inner mobile-nav-inner">
        <NavMenuItem
          v-for="menu in props.tenant.menus"
          :key="`mobile-${menu.title}-${getMenuLink(menu)}`"
          :item="menu"
        />
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  background: #fff;
  border-bottom: 1px solid #d7dde4;
}

.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-main {
  min-height: 84px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.header-left {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  color: #10233f;
  text-decoration: none;
  flex-shrink: 0;
  cursor: default !important;
}

.logo-mark {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #204c82;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 700;
}

.brand-text {
  font-size: 1.6rem;
  font-weight: 700;
}

.desktop-nav {
  display: flex;
  align-items: stretch;
  gap: 2rem;
  min-height: 54px;
}

.header-tools {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-shrink: 0;
}

.auth-link,
.account-trigger,
.account-item,
.menu-toggle {
  cursor: default !important;
}

.auth-link,
.account-trigger {
  color: #204c82;
  font-weight: 700;
  text-decoration: none;
  background: transparent;
  border: 0;
  font-size: 1rem;
}

.auth-link:hover,
.auth-link:focus-visible,
.account-trigger:hover,
.account-trigger:focus-visible {
  color: #0d3e72;
}

.account-menu {
  position: relative;
}

.account-trigger {
  padding: 0.35rem 0.45rem;
  border-radius: 0.55rem;
}

.account-menu:hover .account-trigger,
.account-menu:focus-within .account-trigger {
  background: #edf4fb;
}

.account-dropdown-wrap {
  position: absolute;
  top: 100%;
  right: 0;
  padding-top: 0.5rem;
  display: none;
  z-index: 40;
}

.account-dropdown {
  min-width: 150px;
  padding: 0.45rem 0;
  border: 1px solid #d7dde4;
  border-radius: 0.8rem;
  background: #fff;
  box-shadow: 0 10px 24px rgba(16, 35, 63, 0.08);
}

.account-menu:hover .account-dropdown-wrap,
.account-menu:focus-within .account-dropdown-wrap {
  display: block;
}

.account-item {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  color: #17304f;
  text-decoration: none;
  background: transparent;
  border: 0;
  text-align: left;
}

.account-item:hover,
.account-item:focus-visible {
  background: #edf4fb;
  color: #0d3e72;
}

.menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid #cfd7df;
  border-radius: 0.7rem;
  background: #fff;
  align-items: center;
  justify-content: center;
}

.hamburger-icon {
  display: inline-flex;
  flex-direction: column;
  gap: 0.24rem;
}

.hamburger-icon span {
  width: 18px;
  height: 2px;
  background: #15304e;
  border-radius: 999px;
}

.close-icon {
  color: #15304e;
  font-size: 1.45rem;
  line-height: 1;
}

.mobile-nav {
  display: none;
  border-top: 1px solid #eef2f6;
}

@media (max-width: 768px) {
  .header-main {
    min-height: 72px;
  }

  .brand-text {
    font-size: 1.25rem;
  }

  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .mobile-nav.open {
    display: block;
  }

  .mobile-nav-inner {
    padding: 0.5rem 0 0.75rem;
  }
}
</style>
