<script setup lang="ts">
const route = useRoute();
const router = useRouter();
const { setToken } = useAuth();

const token = computed(() => String(route.query.token ?? ""));

if (token.value) {
  setToken(token.value);
}

onMounted(() => {
  if (token.value) {
    setTimeout(() => {
      router.replace("/");
    }, 1200);
  }
});
</script>

<template>
  <main>
    <h1>Kakao Login Success</h1>
    <p v-if="token">토큰이 저장되었습니다. 잠시 후 홈으로 이동합니다.</p>
    <p v-else>토큰이 없습니다. 다시 로그인해 주세요.</p>
  </main>
</template>