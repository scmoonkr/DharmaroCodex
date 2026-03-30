function decodeStatePayload(value) {
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  } catch {
    return {};
  }
}

function getKakaoConfig() {
  const clientId = process.env.KAKAO_ID;
  const clientSecret = process.env.KAKAO_SECURITY;
  const redirectUri = process.env.KAKAO_REDIRECT_URI;

  if (!clientId) {
    throw new Error("Missing KAKAO_ID environment variable");
  }

  if (!clientSecret) {
    throw new Error("Missing KAKAO_SECURITY environment variable");
  }

  if (!redirectUri) {
    throw new Error("Missing KAKAO_REDIRECT_URI environment variable");
  }

  return {
    clientId,
    clientSecret,
    redirectUri
  };
}

function encodeStatePayload(payload) {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

export function buildKakaoAuthUrl({ returnTo }) {
  const { clientId, redirectUri } = getKakaoConfig();
  const state = encodeStatePayload({ returnTo });
  const url = new URL("https://kauth.kakao.com/oauth/authorize");

  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("state", state);

  return url.toString();
}

export async function fetchKakaoAccessToken({ code }) {
  const { clientId, clientSecret, redirectUri } = getKakaoConfig();
  const response = await fetch("https://kauth.kakao.com/oauth/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=utf-8"
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      code
    })
  });

  if (!response.ok) {
    throw new Error("Failed to get Kakao access token");
  }

  return response.json();
}

export async function fetchKakaoProfile(accessToken) {
  const response = await fetch("https://kapi.kakao.com/v2/user/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error("Failed to get Kakao profile");
  }

  return response.json();
}

export function readKakaoState(state) {
  return decodeStatePayload(state);
}