<script setup lang="ts">

import { Search } from 'lucide-vue-next'
import { onMounted } from 'vue'
import { useGetSiteLinks } from '~/composables/endpoints'
import { useThemeColor } from '~/composables/useThemeColor'

// Fetch API data (async)
const { data: siteLinks } = await useGetSiteLinks()

// Set the dynamic theme color CSS variable
const { setThemeColor } = useThemeColor()
if (siteLinks.value?.theme_color) {
  onMounted(() => {
    if (typeof window !== 'undefined') {
      setThemeColor(siteLinks.value.theme_color)
    }
  })
}

// Default theme color (computed so it reacts when siteLinks loads)
const initialThemeColor = computed(
    () => siteLinks.value?.theme_color || '#000000'
)

</script>

<template>
    <header :style="{ backgroundColor: initialThemeColor }" class="relative">
        <div
            class="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        >
            <NuxtLink
                class="text-xs font-medium !text-white hover:underline md:text-sm"
            >
                Official Directory
            </NuxtLink>

            <div class="flex items-center gap-3 md:gap-6">
                <button
                    class="text-white transition-colors hover:text-gray-200"
                >
                    <Search />
                </button>
                <NuxtLink
                    class="text-xs font-medium !text-white hover:underline md:text-sm"
                >
                    Hotline Numbers
                </NuxtLink>
            </div>
        </div>
    </header>
</template>
