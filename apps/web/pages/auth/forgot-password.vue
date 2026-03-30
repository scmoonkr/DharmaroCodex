<script setup lang="ts">
const email = ref("");
const loading = ref(false);
const message = ref("");
const { requestPasswordReset } = useAuthForms();

async function submitForgotPassword() {
  loading.value = true;
  message.value = "";

  try {
    const response = await requestPasswordReset({ email: email.value });
    message.value = response.message ?? "비밀번호 재설정 요청이 접수되었습니다.";
  } catch (error: any) {
    message.value = error?.data?.message ?? "요청에 실패했습니다.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="auth-page">
    <h1>비밀번호 찾기</h1>

    <form class="auth-form" @submit.prevent="submitForgotPassword">
      <label>
        이메일
        <input v-model="email" type="email" required />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? "처리 중..." : "재설정 요청" }}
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