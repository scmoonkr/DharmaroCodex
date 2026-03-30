<script setup lang="ts">
const name = ref("");
const email = ref("");
const password = ref("");
const loading = ref(false);
const message = ref("");
const { kakaoLoginUrl, registerWithEmail } = useAuthForms();

async function submitRegister() {
  loading.value = true;
  message.value = "";

  try {
    const response = await registerWithEmail({
      name: name.value,
      email: email.value,
      password: password.value
    });

    message.value = response.message ?? "회원가입이 완료되었습니다.";
  } catch (error: any) {
    message.value = error?.data?.message ?? "회원가입에 실패했습니다.";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="auth-page">
    <h1>회원가입</h1>

    <form class="auth-form" @submit.prevent="submitRegister">
      <label>
        이름
        <input v-model="name" type="text" />
      </label>

      <label>
        이메일
        <input v-model="email" type="email" required />
      </label>

      <label>
        비밀번호
        <input v-model="password" type="password" required />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? "처리 중..." : "이메일 회원가입" }}
      </button>
    </form>

    <a class="kakao-button" :href="kakaoLoginUrl()">Kakao 회원가입</a>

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

.kakao-button {
  display: inline-block;
  padding: 0.75rem 1rem;
  background: #fee500;
  color: #000;
  text-align: center;
}

.auth-links {
  display: flex;
  gap: 1rem;
}
</style>