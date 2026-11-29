import { ApiError, type FieldError } from "./errors";

const API_URL: string =
  import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

type Envelope<T> =
  | { success: true; message?: string; data: T }
  | {
      success: false;
      error: { code: string; message: string; details?: FieldError[] };
    };

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  skipRefresh?: boolean;
};

// Access token chỉ nằm trong bộ nhớ
let accessToken: string | null = null;
let sessionExpiredHandler: (() => void) | null = null;
let refreshPromise: Promise<void> | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};
export const setSessionExpiredHandler = (fn: (() => void) | null) => {
  sessionExpiredHandler = fn;
};

async function send<T>(
  path: string,
  { method = "GET", body }: RequestOptions,
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      credentials: "include", // để trình duyệt gửi/nhận cookie refresh token
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, "NETWORK_ERROR", "Cannot reach the server");
  }

  let json: Envelope<T> | null = null;
  try {
    json = (await res.json()) as Envelope<T>;
  } catch {
    // body rỗng hoặc không phải JSON
  }

  if (!res.ok || !json || !json.success) {
    const e = json && !json.success ? json.error : null;
    throw new ApiError(
      res.status,
      e?.code ?? "UNKNOWN_ERROR",
      e?.message ?? "Request failed",
      e?.details,
    );
  }
  return json.data;
}

// Single-flight: nhiều nơi cùng gọi thì chỉ gửi 1 request refresh
export function refreshAccessToken(): Promise<void> {
  refreshPromise ??= send<{ accessToken: string }>("/auth/refresh", {
    method: "POST",
  })
    .then((data) => {
      accessToken = data.accessToken;
    })
    .catch((err) => {
      accessToken = null;
      throw err;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  try {
    return await send<T>(path, options);
  } catch (err) {
    // Chỉ khi access token thiếu/hết hạn mới thử refresh (không áp dụng cho sai mật khẩu...)
    const tokenProblem =
      err instanceof ApiError &&
      err.code === "UNAUTHORIZED" &&
      !options.skipRefresh;
    if (!tokenProblem) throw err;

    try {
      await refreshAccessToken();
    } catch {
      sessionExpiredHandler?.();
      throw err;
    }
    return send<T>(path, options); // thử lại 1 lần với token mới
  }
}
