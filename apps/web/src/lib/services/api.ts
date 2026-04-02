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

function handleUnauthorized(res: Response): void {
  if (res.status === 401 && typeof window !== 'undefined') {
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

  handleUnauthorized(res)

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

  handleUnauthorized(res)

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
