export function useApi<T>(key: string, endpoint: string, options: any = {}) {
    const config = useRuntimeConfig()

    return useFetch<T>(endpoint, {
        key,
        baseURL: config.public.apiBaseUrl,
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })
}
