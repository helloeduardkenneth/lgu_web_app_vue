<script setup lang="ts">
import { Topbar, Footer, Navbar } from '~/components/layouts'
import { onMounted } from 'vue'
import { useGetServices, useGetSiteLinks } from '~/composables/endpoints'
import { useThemeColor } from '~/composables/useThemeColor'
import type { ServicesData, SiteSettings } from '~/types/footer.types'

// Fetch server-side data with composables
const { data: siteLinks } = await useGetSiteLinks()
const { data: services } = await useGetServices()

const defaultSiteSettings: SiteSettings = {
    city_name: '',
    logo: null,
    social_links: [],
    theme_color: '#000000',
}

const siteLinksValue: SiteSettings = siteLinks.value ?? defaultSiteSettings
const servicesValue: ServicesData[] = services.value ?? []

const { setThemeColor } = useThemeColor()

if (siteLinksValue.theme_color) {
    onMounted(() => {
        setThemeColor(siteLinksValue.theme_color)
    })
}
</script>

<template>
    <div class="font-sans antialiased">
        <Topbar />
        <Navbar :site-links="siteLinksValue" />
        <main>
            <slot />
        </main>
        <Footer :site-links="siteLinksValue" :services="servicesValue" />
    </div>
</template>
