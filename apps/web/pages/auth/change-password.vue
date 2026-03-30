<script setup lang="ts">
const currentPassword = ref("");
const newPassword = ref("");
const loading = ref(false);
const message = ref("");
const { changePassword } = useAuthForms();

async function submitChangePassword() {
  loading.value = true;
  message.value = "";

  try {
    const response = await changePassword({
      currentPassword: currentPassword.value,
      newPassword: newPassword.value
    });

    message.value = response.message ?? "비밀번호가 변경되었습니다.";
  } catch (error: any) {
    message.value = error?.data?.message ?? "변경에 실패했습니다.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="auth-page">
    <h1>비밀번호 변경</h1>

    <form class="auth-form" @submit.prevent="submitChangePassword">
      <label>
        현재 비밀번호
        <input v-model="currentPassword" type="password" required />
      </label>

      <label>
        새 비밀번호
        <input v-model="newPassword" type="password" required />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? "처리 중..." : "비밀번호 변경" }}
      </button>
    </form>

    <p v-if="message">{{ message }}</p>

    <nav class="auth-links">
      <NuxtLink to="/auth/login">로그인</NuxtLink>
    </nav>
  </main>
</template>

<style scoped>
.auth-page {
  max-width: 420px;
  margin: 0 auto;
  padding: 2rem 1rem;
  display: grid;
  gap: 1rem;
}

.auth-form {
  display: grid;
  gap: 0.75rem;
}

label {
  display: grid;
  gap: 0.35rem;
}

.auth-links {
  display: flex;
  gap: 1rem;
}
</style>