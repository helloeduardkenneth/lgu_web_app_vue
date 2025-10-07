import type { SiteSettingsData } from '~/types/api'

export default function useGetSiteLinks() {
    return useApi<SiteSettingsData>('GET_SITE_LINKS', '/site-settings')
}
