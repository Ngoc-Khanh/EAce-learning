import { signOut } from 'next-auth/react'

const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX ?? ''

interface ApiResponse<T = unknown> {
  success: boolean
  errorCode: number
  message: string[]
  data: T | null
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  token?: string
}

let isRefreshing = false
let refreshPromise: Promise<string | null> | null = null

async function tryRefreshToken(
  refreshToken: string
): Promise<{ accessToken: string; refreshToken: string } | null> {
  try {
    const res = await fetch(`${API_PREFIX}/eace-learning/auths/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    if (!res.ok) return null
    const json: ApiResponse<{
      accessToken: string
      refreshToken: string
    }> = await res.json()
    if (!json.success || !json.data) return null
    return json.data
  } catch {
    return null
  }
}

function handleUnauthorized(): void {
  if (typeof window !== 'undefined') {
    const locale = window.location.pathname.split('/')[1] || 'en'
    signOut({ callbackUrl: `/${locale}/login` })
  }
}

async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { body, token, headers: customHeaders, ...rest } = options

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(customHeaders as Record<string, string>),
  }

  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_PREFIX}${path}`, {
    headers,
    body: body ? JSON.stringify(body) : undefined,
    ...rest,
  })

  if (res.status === 401 && token && typeof window !== 'undefined') {
    // Try to refresh token before signing out
    const session = await import('next-auth/react').then((m) => m.getSession())
    const refreshToken = (session?.user as any)?.refreshToken

    if (refreshToken) {
      if (!isRefreshing) {
        isRefreshing = true
        refreshPromise = tryRefreshToken(refreshToken).then((tokens) => {
          isRefreshing = false
          refreshPromise = null
          return tokens?.accessToken ?? null
        })
      }

      const newAccessToken = await refreshPromise
      if (newAccessToken) {
        // Retry the request with the new token
        headers['Authorization'] = `Bearer ${newAccessToken}`
        const retryRes = await fetch(`${API_PREFIX}${path}`, {
          headers,
          body: body ? JSON.stringify(body) : undefined,
          ...rest,
        })
        return retryRes.json()
      }
    }

    handleUnauthorized()
  }

  const json: ApiResponse<T> = await res.json()
  return json
}

async function uploadFile<T>(
  path: string,
  formData: FormData,
  options: { token?: string } = {}
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {}

  if (options.token) headers['Authorization'] = `Bearer ${options.token}`

  const res = await fetch(`${API_PREFIX}${path}`, {
    method: 'POST',
    headers,
    body: formData,
  })

  if (res.status === 401) {
    handleUnauthorized()
  }

  const json: ApiResponse<T> = await res.json()
  return json
}

export const api = {
  get: <T>(path: string, opts?: RequestOptions) =>
    request<T>(path, { ...opts, method: 'GET' }),

  post: <T>(path: string, body?: unknown, opts?: RequestOptions) =>
    request<T>(path, { ...opts, method: 'POST', body }),

  patch: <T>(path: string, body?: unknown, opts?: RequestOptions) =>
    request<T>(path, { ...opts, method: 'PATCH', body }),

  put: <T>(path: string, body?: unknown, opts?: RequestOptions) =>
    request<T>(path, { ...opts, method: 'PUT', body }),

  delete: <T>(path: string, opts?: RequestOptions) =>
    request<T>(path, { ...opts, method: 'DELETE' }),

  upload: <T>(path: string, formData: FormData, opts?: { token?: string }) =>
    uploadFile<T>(path, formData, opts),
}
