type TenantMenu = {
  title: string;
  path?: string;
  description?: string;
  children?: TenantMenu[];
};

type TenantPage = {
  slug: string;
  title: string;
  content: string;
};

type TenantCategory = {
  slug: string;
  name: string;
};

type TenantFeatures = {
  schedule: boolean;
  community: boolean;
  notice: boolean;
};

type TenantBlock = {
  type: "Hero" | "Notice" | "Schedule" | "Community";
  title: string;
  description?: string;
  items?: string[];
  ctaLabel?: string;
  ctaPath?: string;
};

type AuthUser = {
  nickname: string;
  email: string;
};

type Tenant = {
  slug: string;
  name: string;
  logo: string;
  template: string;
  blocks: TenantBlock[];
  pages: TenantPage[];
  menus: TenantMenu[];
  features: TenantFeatures;
  categories: TenantCategory[];
};

type TenantPost = {
  tenant: string;
  category: string;
  title: string;
  content: string;
  createdAt: string;
};

const DEFAULT_TENANT: Tenant = {
  slug: "portal",
  name: "Dharmaro Portal",
  logo: "DH",
  template: "portal",
  blocks: [
    {
      type: "Hero",
      title: "Dharmaro Portal",
      description: "전국 사찰 홈페이지를 연결하는 포털입니다.",
      ctaLabel: "사찰 둘러보기",
      ctaPath: "/temples"
    }
  ],
  pages: [
    {
      slug: "notice",
      title: "포털 공지",
      content: "Dharmaro 포털의 주요 공지와 업데이트를 안내합니다."
    }
  ],
  menus: [
    {
      title: "공지",
      path: "/notice",
      description: "포털 공지"
    }
  ],
  features: {
    schedule: false,
    community: false,
    notice: true
  },
  categories: []
};

function getCurrentRequestUrl() {
  if (import.meta.client) {
    return new URL(window.location.href);
  }

  return useRequestURL();
}

function getCurrentHostname() {
  return getCurrentRequestUrl().hostname;
}

function resolveApiOrigin() {
  const config = useRuntimeConfig();
  const apiUrl = new URL(config.public.apiOrigin);
  const currentHostname = getCurrentHostname();

  if (currentHostname === "localhost" || currentHostname.endsWith(".localhost")) {
    apiUrl.hostname = currentHostname;
  }

  return apiUrl.origin;
}

function resolveWebOrigin() {
  const config = useRuntimeConfig();
  const requestUrl = getCurrentRequestUrl();

  if (requestUrl.hostname === "localhost" || requestUrl.hostname.endsWith(".localhost")) {
    return requestUrl.origin;
  }

  return config.public.webOrigin;
}

function resolveTenantApiBaseUrl() {
  return `${resolveApiOrigin()}/api`;
}

function decodeBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");

  if (!import.meta.client) {
    return "";
  }

  return decodeURIComponent(
    atob(padded)
      .split("")
      .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
      .join("")
  );
}

function parseTokenUser(token: string | null) {
  if (!token || !import.meta.client) {
    return null;
  }

  const [, payload] = token.split(".");

  if (!payload) {
    return null;
  }

  try {
    const parsed = JSON.parse(decodeBase64Url(payload));
    return {
      nickname: String(parsed.nickname ?? parsed.name ?? "사용자"),
      email: String(parsed.email ?? "")
    } as AuthUser;
  } catch {
    return null;
  }
}

export function getMenuLink(menu?: TenantMenu | null) {
  if (!menu) {
    return "/";
  }

  if (menu.path) {
    return menu.path;
  }

  if (menu.children?.length) {
    return getMenuLink(menu.children[0]);
  }

  return "/";
}

export function flattenMenus(menus: TenantMenu[]) {
  return menus.flatMap((menu) => {
    const childMenus = menu.children?.length ? flattenMenus(menu.children) : [];
    return [menu, ...childMenus];
  });
}

export function useTenant() {
  const tenant = useState<Tenant>("tenant", () => DEFAULT_TENANT);

  async function fetchTenant() {
    tenant.value = await $fetch<Tenant>(`${resolveTenantApiBaseUrl()}/tenant/current`);
    return tenant.value;
  }

  return {
    tenant,
    fetchTenant
  };
}

export function useTenantPosts() {
  async function fetchPosts(category: string) {
    const response = await $fetch<{ tenant: string; category: string; items: TenantPost[] }>(`${resolveTenantApiBaseUrl()}/posts`, {
      query: { category }
    });

    return response.items;
  }

  return {
    fetchPosts
  };
}

export function useAuth() {
  const token = useState<string | null>("auth-token", () => null);
  const loginUrl = useState<string>("auth-login-url", () => "#");
  const user = useState<AuthUser | null>("auth-user", () => null);

  function setLoginUrl() {
    const returnTo = `${resolveWebOrigin()}/auth/success`;
    loginUrl.value = `${resolveApiOrigin()}/api/auth/kakao?returnTo=${encodeURIComponent(returnTo)}`;
  }

  function syncUser() {
    user.value = parseTokenUser(token.value);
  }

  function setToken(nextToken: string) {
    token.value = nextToken;
    syncUser();

    if (import.meta.client) {
      localStorage.setItem("dharmaro_token", nextToken);
    }
  }

  function clearToken() {
    token.value = null;
    user.value = null;

    if (import.meta.client) {
      localStorage.removeItem("dharmaro_token");
    }
  }

  function loadToken() {
    if (import.meta.client) {
      token.value = localStorage.getItem("dharmaro_token");
      syncUser();
    }
  }

  return {
    token,
    user,
    loginUrl,
    setLoginUrl,
    setToken,
    clearToken,
    loadToken
  };
}
