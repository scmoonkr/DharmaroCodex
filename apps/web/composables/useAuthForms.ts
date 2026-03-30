type AuthResponse = {
  token?: string;
  message?: string;
};

export function useAuthForms() {
  const { setToken, loginUrl, setLoginUrl, token } = useAuth();
  const apiBase = `${useRuntimeConfig().public.apiOrigin}/api/auth`;

  function authHeaders() {
    return token.value
      ? { Authorization: `Bearer ${token.value}` }
      : {};
  }

  function kakaoLoginUrl() {
    setLoginUrl();
    return loginUrl.value;
  }

  async function loginWithEmail(payload: { email: string; password: string }) {
    const response = await $fetch<AuthResponse>(`${apiBase}/login`, {
      method: "POST",
      body: payload
    });

    if (response.token) {
      setToken(response.token);
    }

    return response;
  }

  async function registerWithEmail(payload: { email: string; password: string; name?: string }) {
    const response = await $fetch<AuthResponse>(`${apiBase}/register`, {
      method: "POST",
      body: payload
    });

    if (response.token) {
      setToken(response.token);
    }

    return response;
  }

  async function requestPasswordReset(payload: { email: string }) {
    return $fetch<AuthResponse>(`${apiBase}/forgot-password`, {
      method: "POST",
      body: payload
    });
  }

  async function changePassword(payload: { currentPassword: string; newPassword: string }) {
    return $fetch<AuthResponse>(`${apiBase}/change-password`, {
      method: "POST",
      headers: authHeaders(),
      body: payload
    });
  }

  return {
    kakaoLoginUrl,
    loginWithEmail,
    registerWithEmail,
    requestPasswordReset,
    changePassword
  };
}