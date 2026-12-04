/**
 * Murmur API Client
 * Centralized API communication with authentication, retries, and error handling.
 */

import {
  ApiError,
  ApiErrorCode,
  LoginRequest,
  LoginResponse,
  RefreshRequest,
  RefreshResponse,
  LogoutResponse,
  OwnerPrincipal,
  ChangePasswordRequest,
  SessionsResponse,
  RegisterDeviceRequest,
  RegisterDeviceResponse,
  DevicesResponse,
  PublicFeedResponse,
  PublicPost,
  PublicSearchParams,
  PublicSearchResponse,
  CreatePostRequest,
  UpdatePostRequest,
  PostsListParams,
  PostsListResponse,
  PostResponse,
  ResolveConflictRequest,
  PostRevisionsResponse,
  PushSyncRequest,
  PushSyncResponse,
  PullSyncParams,
  PullSyncResponse,
  SyncStatusResponse,
  SyncSnapshotResponse,
  InitiateUploadRequest,
  InitiateUploadResponse,
  UploadProgressResponse,
  CompleteUploadResponse,
  SignedUrlRequest,
  SignedUrlResponse,
  MediaObject,
  OwnerSearchParams,
  OwnerSearchResponse,
  CreateExportResponse,
  ExportStatusResponse,
  DiagnosticsResponse,
  HealthLiveResponse,
  HealthReadyResponse,
  isApiError,
} from '../../types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://murmur-api-ltvn.onrender.com';
const API_VERSION = 'v1';

// In development, use Vite proxy (/api). In production, use full URL.
const isDev = import.meta.env.DEV;

function buildUrl(path: string): string {
  if (isDev) {
    return `/api/${API_VERSION}${path}`;
  }
  return `${API_BASE_URL}/api/${API_VERSION}${path}`;
}

// ============================================
// Token Storage
// ============================================

const ACCESS_TOKEN_KEY = 'murmur_access_token';
const REFRESH_TOKEN_KEY = 'murmur_refresh_token';
const TOKEN_EXPIRY_KEY = 'murmur_token_expiry';

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens(access: string, refresh: string, expiresIn: number): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, access);
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  localStorage.setItem(TOKEN_EXPIRY_KEY, String(Date.now() + expiresIn * 1000));
}

export function clearTokens(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(TOKEN_EXPIRY_KEY);
}

export function isTokenExpired(): boolean {
  const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
  if (!expiry) return true;
  return Date.now() >= parseInt(expiry, 10) - 30000; // 30s buffer
}

// ============================================
// Request/Response Handling
// ============================================

interface RequestOptions {
  method?: string;
  body?: BodyInit | null;
  headers?: HeadersInit;
  params?: Record<string, string | number | boolean | undefined>;
  requireAuth?: boolean;
  skipRefresh?: boolean;
  signal?: AbortSignal;
}

class ApiErrorClass extends Error {
  constructor(
    public readonly code: ApiErrorCode,
    public readonly message: string,
    public readonly requestId: string,
    public readonly status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type');
  const isJson = contentType?.includes('application/json');

  if (!response.ok) {
    let errorData: ApiError | null = null;
    if (isJson) {
      try {
        errorData = await response.json();
      } catch {
        // Ignore parse errors
      }
    }

    if (errorData && isApiError(errorData)) {
      throw new ApiErrorClass(
        errorData.error.code as ApiErrorCode,
        errorData.error.message,
        errorData.error.request_id,
        response.status
      );
    }

    throw new ApiErrorClass(
      'internal_error',
      `HTTP ${response.status}: ${response.statusText}`,
      '',
      response.status
    );
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return undefined as T;
  }

  if (isJson) {
    return response.json();
  }

  return response.text() as T;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs = 30000
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  const callerSignal = options.signal;
  const abortFromCaller = () => controller.abort(callerSignal?.reason);
  if (callerSignal?.aborted) abortFromCaller();
  else callerSignal?.addEventListener('abort', abortFromCaller, { once: true });

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
    callerSignal?.removeEventListener('abort', abortFromCaller);
  }
}

// ============================================
// Core Request Function
// ============================================

let refreshPromise: Promise<RefreshResponse> | null = null;

async function refreshAccessToken(): Promise<RefreshResponse> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new ApiErrorClass('unauthorized', 'No refresh token available', '', 401);
  }

  // Prevent multiple simultaneous refresh attempts
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const response = await fetchWithTimeout(buildUrl('/auth/refresh'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken } satisfies RefreshRequest),
    });

    const data = await parseResponse<RefreshResponse>(response);
    setTokens(data.access_token, data.refresh_token, data.access_expires_in);
    return data;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, requireAuth = true, skipRefresh = false, headers, ...fetchOptions } = options;

  // Build URL with query params - handle relative URLs in dev mode
  const baseUrl = buildUrl(path);
  const url = isDev ? new URL(baseUrl, window.location.origin) : new URL(baseUrl);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  // Prepare headers
  const requestHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    ...headers,
  };

  // Add auth header if required
  if (requireAuth) {
    const accessToken = getAccessToken();
    if (accessToken) {
      (requestHeaders as Record<string, string>)['Authorization'] = `Bearer ${accessToken}`;
    }
  }

  const doRequest = async (): Promise<Response> => {
    return fetchWithTimeout(url.toString(), {
      ...fetchOptions,
      headers: requestHeaders,
    });
  };

  let response = await doRequest();

  // Handle 401 with automatic token refresh
  if (response.status === 401 && requireAuth && !skipRefresh) {
    const errorData = await response.clone().json().catch(() => null);
    const isTokenError = errorData?.error?.code === 'unauthorized' || errorData?.error?.code === 'refresh_reuse_detected';

    if (isTokenError) {
      try {
        await refreshAccessToken();
        // Retry with new token
        const newAccessToken = getAccessToken();
        if (newAccessToken) {
          (requestHeaders as Record<string, string>)['Authorization'] = `Bearer ${newAccessToken}`;
          response = await doRequest();
        }
      } catch {
        // Refresh failed - clear tokens and throw
        clearTokens();
        throw new ApiErrorClass('unauthorized', 'Session expired. Please log in again.', '', 401);
      }
    }
  }

  return parseResponse<T>(response);
}

// ============================================
// API Methods
// ============================================

export const api = {
  // Auth
  auth: {
    login: (data: LoginRequest) =>
      request<LoginResponse>('/auth/login', { method: 'POST', body: JSON.stringify(data), requireAuth: false }),

    refresh: (data: RefreshRequest) =>
      request<RefreshResponse>('/auth/refresh', { method: 'POST', body: JSON.stringify(data), requireAuth: false, skipRefresh: true }),

    logout: () =>
      request<LogoutResponse>('/auth/logout', { method: 'POST', requireAuth: true }),

    logoutAll: () =>
      request<LogoutResponse>('/auth/logout-all', { method: 'POST', requireAuth: true }),

    me: () =>
      request<OwnerPrincipal>('/auth/me', { requireAuth: true }),

    changePassword: (data: ChangePasswordRequest) =>
      request<void>('/auth/password/change', { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    sessions: () =>
      request<SessionsResponse>('/auth/sessions', { requireAuth: true }),

    revokeSession: (sessionId: string) =>
      request<LogoutResponse>(`/auth/sessions/${sessionId}`, { method: 'DELETE', requireAuth: true }),
  },

  // Devices
  devices: {
    register: (data: RegisterDeviceRequest) =>
      request<RegisterDeviceResponse>('/devices', { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    list: () =>
      request<DevicesResponse>('/devices', { requireAuth: true }),

    revoke: (deviceId: string) =>
      request<LogoutResponse>(`/devices/${deviceId}`, { method: 'DELETE', requireAuth: true }),
  },

  // Public Feed
  public: {
    feed: async (cursor?: string, limit = 20, signal?: AbortSignal): Promise<PublicFeedResponse> => {
      const response = await request<PublicFeedResponse & { posts?: PublicPost[] }>(
        '/public/feed',
        { params: { cursor, limit }, requireAuth: false, signal },
      );
      const items = Array.isArray(response.items)
        ? response.items
        : Array.isArray(response.posts) ? response.posts : [];

      return {
        ...response,
        items: items
          .filter((post): post is PublicPost => Boolean(post && typeof post === 'object'))
          .map((post) => ({ ...post, media: Array.isArray(post.media) ? post.media : [] })),
      };
    },

    post: (postId: string, signal?: AbortSignal) =>
      request<PublicPost>(`/public/posts/${postId}`, { requireAuth: false, signal }),

    unlistedPost: (shareToken: string) =>
      request<PublicPost>(`/public/u/${shareToken}`, { requireAuth: false }),

    media: (mediaId: string) =>
      request<MediaObject>(`/public/media/${mediaId}`, { requireAuth: false }),

    mediaContent: (mediaId: string) =>
      fetchWithTimeout(buildUrl(`/public/media/${mediaId}/content`), {}),

    search: (params: PublicSearchParams, signal?: AbortSignal) =>
      request<PublicSearchResponse>('/public/search', { params: params as unknown as Record<string, string | number | boolean | undefined>, requireAuth: false, signal }),
  },

  // Owner Posts
  posts: {
    create: (data: CreatePostRequest) =>
      request<PostResponse>('/posts', { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    list: (params: PostsListParams = {}, signal?: AbortSignal) =>
      request<PostsListResponse>('/posts', { params: params as Record<string, string | number | boolean | undefined>, requireAuth: true, signal }),

    get: (postId: string, signal?: AbortSignal) =>
      request<PostResponse>(`/posts/${postId}`, { requireAuth: true, signal }),

    update: (postId: string, data: UpdatePostRequest) =>
      request<PostResponse>(`/posts/${postId}`, { method: 'PATCH', body: JSON.stringify(data), requireAuth: true }),

    delete: (postId: string) =>
      request<LogoutResponse>(`/posts/${postId}`, { method: 'DELETE', requireAuth: true }),

    resolve: (postId: string, data: ResolveConflictRequest) =>
      request<PostResponse>(`/posts/${postId}/resolve`, { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    revisions: (postId: string, cursor?: string, limit = 20) =>
      request<PostRevisionsResponse>(`/posts/${postId}/revisions`, { params: { cursor, limit }, requireAuth: true }),
  },

  // Sync
  sync: {
    push: (data: PushSyncRequest) =>
      request<PushSyncResponse>('/sync/push', { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    pull: (params: PullSyncParams = {}) =>
      request<PullSyncResponse>('/sync/pull', { params: params as Record<string, string | number | boolean | undefined>, requireAuth: true }),

    status: () =>
      request<SyncStatusResponse>('/sync/status', { requireAuth: true }),

    snapshot: () =>
      request<SyncSnapshotResponse>('/sync/snapshot', { requireAuth: true }),
  },

  // Media
  media: {
    initiateUpload: (data: InitiateUploadRequest) =>
      request<InitiateUploadResponse>('/media/uploads', { method: 'POST', body: JSON.stringify(data), requireAuth: true }),

    uploadChunk: (uploadId: string, chunk: Blob, start: number, end: number, totalSize: number) =>
      request<UploadProgressResponse>(`/media/uploads/${uploadId}`, {
        method: 'PUT',
        headers: {
          'Content-Range': `bytes ${start}-${end}/${totalSize}`,
          'Content-Type': 'application/octet-stream',
        },
        body: chunk,
        requireAuth: true,
      }),

    checkProgress: async (uploadId: string) => {
      const token = getAccessToken();
      if (!token) throw new ApiErrorClass('unauthorized', 'Please sign in to manage uploads.', '', 401);
      const response = await fetchWithTimeout(buildUrl(`/media/uploads/${uploadId}`), {
        method: 'HEAD',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) await parseResponse<void>(response);
      const range = response.headers.get('Content-Range');
      return range ? parseInt(range.split('/').pop() || '0', 10) : 0;
    },
    // Helper for media uploads that need direct API calls
    _buildUrl: buildUrl,

    completeUpload: (uploadId: string) =>
      request<CompleteUploadResponse>(`/media/uploads/${uploadId}/complete`, { method: 'POST', requireAuth: true }),

    get: (mediaId: string) =>
      request<MediaObject>(`/media/${mediaId}`, { requireAuth: true }),

    content: (mediaId: string) => {
      const token = getAccessToken();
      if (!token) throw new ApiErrorClass('unauthorized', 'Please sign in to view this media.', '', 401);
      return fetchWithTimeout(buildUrl(`/media/${mediaId}/content`), { headers: { Authorization: `Bearer ${token}` } });
    },

    signedUrl: (mediaId: string, expiresIn = 3600) =>
      request<SignedUrlResponse>(`/media/${mediaId}/signed-url`, {
        method: 'POST',
        body: JSON.stringify({ expires_in: expiresIn } satisfies SignedUrlRequest),
        requireAuth: true,
      }),

    delete: (mediaId: string) =>
      request<LogoutResponse>(`/media/${mediaId}`, { method: 'DELETE', requireAuth: true }),
  },

  // Owner Search
  search: (params: OwnerSearchParams) =>
    request<OwnerSearchResponse>('/search', { params: params as unknown as Record<string, string | number | boolean | undefined>, requireAuth: true }),

  // Admin
  admin: {
    createExport: () =>
      request<CreateExportResponse>('/admin/export', { method: 'POST', requireAuth: true }),

    exportStatus: (exportId: string) =>
      request<ExportStatusResponse>(`/admin/export/${exportId}`, { requireAuth: true }),

    diagnostics: () =>
      request<DiagnosticsResponse>('/admin/diagnostics', { requireAuth: true }),
  },

  // Health
  health: {
    live: () =>
      request<HealthLiveResponse>('/health/live', { requireAuth: false }),

    ready: () =>
      request<HealthReadyResponse>('/health/ready', { requireAuth: false }),
  },
};

// ============================================
// Exports
// ============================================

export { ApiErrorClass as ApiError, buildUrl, refreshAccessToken };
export type { RequestOptions };
