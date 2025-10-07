<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Building, Menu, X } from 'lucide-vue-next'

interface GovernmentIdentity {
    city_name: string
    logo: string | null
}

const props = defineProps<{
    siteLinks: GovernmentIdentity
}>()

// Mobile drawer open/close
const open = ref<boolean>(false)

// Active link checker
const route = useRoute()

const isActive = (href: string) => {
    if (href === '/') return route.path === '/'
    return route.path.startsWith(href)
}

const DATA = {
    navItems: [
        { label: 'Home', href: '/' },
        { label: 'Government', href: '/government' },
        { label: 'Business', href: '/business' },
        { label: 'Travel', href: '/travel' },
        { label: 'News', href: '/news' },
        { label: 'Services', href: '/support-services' },
        { label: 'Profile', href: '/profile' },
        { label: 'Gallery', href: '/gallery' },
        { label: 'Bids', href: '/bids' },
        { label: 'Jobs', href: '/jobs' },
        { label: 'Downloads', href: '/downloads' },
    ],
}
</script>

<template>
    <nav class="border-b border-gray-200 bg-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex h-16 items-center justify-between">
                <!-- Logo -->
                <div class="flex items-center">
                    <NuxtLink to="/" class="flex items-center space-x-2">
                        <template v-if="props.siteLinks.logo">
                            <!-- Use Nuxt Image if installed -->
                            <NuxtImg
                                :alt="props.siteLinks.city_name"
                                :src="props.siteLinks.logo"
                                class="size-6"
                                width="24"
                                height="24"
                            />
                        </template>
                        <template v-else>
                            <Building class="text-primary h-6 w-6" />
                        </template>
                        <span
                            class="text-lgu-primary text-sm font-medium lg:text-lg"
                        >
                            {{ props.siteLinks.city_name }}
                        </span>
                    </NuxtLink>
                </div>

                <!-- Desktop Nav (lg+) -->
                <div class="hidden items-center space-x-6 lg:flex">
                    <NuxtLink
                        v-for="item in DATA.navItems"
                        :key="item.label"
                        :to="item.href"
                        class="relative py-4 text-sm font-medium transition-colors"
                        :class="
                            isActive(item.href)
                                ? '!text-lgu-primary'
                                : 'text-gray-500 hover:text-gray-900'
                        "
                    >
                        {{ item.label }}
                        <span
                            v-if="isActive(item.href)"
                            class="bg-lgu-primary absolute right-0 bottom-0 left-0 h-0.5"
                        />
                    </NuxtLink>
                </div>

                <!-- Mobile Nav -->
                <div class="lg:hidden">
                    <button class="p-2" aria-label="Menu" @click="open = true">
                        <Menu class="h-5 w-5" />
                    </button>

                    <!-- Custom Slideover -->
                    <Teleport to="body">
                        <Transition
                            enter-active-class="transition-opacity duration-300"
                            leave-active-class="transition-opacity duration-300"
                            enter-from-class="opacity-0"
                            leave-to-class="opacity-0"
                        >
                            <div
                                v-if="open"
                                class="bg-opacity-50 fixed inset-0 z-50 bg-black"
                                @click="open = false"
                            />
                        </Transition>

                        <Transition
                            enter-active-class="transition-transform duration-300"
                            leave-active-class="transition-transform duration-300"
                            enter-from-class="translate-x-full"
                            leave-to-class="translate-x-full"
                        >
                            <div
                                v-if="open"
                                class="fixed top-0 right-0 bottom-0 z-50 w-64 bg-white shadow-xl"
                            >
                                <div
                                    class="flex items-center justify-between border-b p-4"
                                >
                                    <h3 class="text-lg font-semibold">Menu</h3>
                                    <button
                                        @click="open = false"
                                        class="rounded-lg p-2 hover:bg-gray-100"
                                        aria-label="Close menu"
                                    >
                                        <X class="h-5 w-5" />
                                    </button>
                                </div>

                                <div class="flex flex-col space-y-4 p-6">
                                    <NuxtLink
                                        v-for="item in DATA.navItems"
                                        :key="item.label"
                                        :to="item.href"
                                        @click="open = false"
                                        class="w-fit border-b-2 border-transparent py-2 text-base font-medium transition-colors"
                                        :class="
                                            isActive(item.href)
                                                ? 'text-primary border-lgu-primary'
                                                : 'text-gray-700 hover:text-gray-900'
                                        "
                                    >
                                        {{ item.label }}
                                    </NuxtLink>
                                </div>
                            </div>
                        </Transition>
                    </Teleport>
                </div>
            </div>
        </div>
    </nav>
</template>
