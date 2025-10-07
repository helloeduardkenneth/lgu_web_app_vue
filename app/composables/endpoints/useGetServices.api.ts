import type { ServicesData } from '~/types/footer.types'

export default function useGetServices() {
    // Fixed function name to match import
    return useApi<ServicesData[]>('GET_SERVICES', '/services')
}
