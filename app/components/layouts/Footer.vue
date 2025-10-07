<script setup lang="ts">
import { Globe } from 'lucide-vue-next'
import type { FooterProps } from '../../types/footer.types'

const props = defineProps<FooterProps>()

// Footer Links
const links = [
    { label: 'Profile', href: '/profile' },
    { label: 'Government', href: '/government' },
    { label: 'Business', href: '/business' },
    { label: 'Travel', href: '/travel' },
    { label: 'News', href: '/news' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Bids', href: '/bids' },
    { label: 'Downloads', href: '/downloads' },
]

const firstColumnLinks = links.slice(0, 5)
const secondColumnLinks = links.slice(5)

const isHovered = ref(false)

// Methods
const handleSubscribe = () => {
    navigateTo('/under-construction')
}

const adjustFontSize = (event: Event) => {
    const input = event.target as HTMLInputElement
    if (input.value.length > 20) {
        input.style.fontSize = '0.75rem'
    } else {
        input.style.fontSize = '1rem'
    }
}
</script>

<template>
    <footer class="border border-t bg-gray-50 py-12 md:py-16">
        <div class="container mx-auto px-8 sm:px-10 lg:px-14">
            <!-- 4-column grid -->
            <div
                class="grid grid-cols-1 gap-y-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-12"
            >
                <!-- Quick Links -->
                <div>
                    <h3 class="mb-6 text-lg font-semibold text-gray-900">
                        Quick links
                    </h3>
                    <div class="grid grid-cols-2 gap-6">
                        <ul class="list-none space-y-3 pl-0">
                            <li
                                v-for="link in firstColumnLinks"
                                :key="link.href"
                            >
                                <NuxtLink
                                    :to="link.href"
                                    class="hover:!text-black text-sm font-medium !text-black transition-colors"
                                >
                                    {{ link.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                        <ul class="list-none space-y-3 pl-0">
                            <li
                                v-for="link in secondColumnLinks"
                                :key="link.href"
                            >
                                <NuxtLink
                                    :to="link.href"
                                    class="hover:!text-black text-sm font-medium !text-black transition-colors"
                                >
                                    {{ link.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Visit our other website -->
                <div>
                    <h3 class="mb-6 text-lg font-semibold text-gray-900">
                        Visit our other website
                    </h3>
                    <ul class="list-none space-y-3 pl-0">
                        <li v-for="service in props.services" :key="service.id">
                            <a
                                :href="service.link"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="!text-black hover:!text-black/50 line-clamp-2 text-sm font-medium transition-colors"
                            >
                                {{ service.name }}
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Social Media -->
                <div>
                    <h3 class="mb-6 text-lg font-semibold text-gray-900">
                        Social Media
                    </h3>
                    <div class="flex space-x-4">
                        <a
                            v-for="social in props.siteLinks.social_links"
                            :key="social.id"
                            :href="social.link"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="transition-opacity hover:opacity-80"
                            :aria-label="social.name"
                        >
                            <img
                                v-if="social.icon"
                                :src="social.icon"
                                :alt="social.name"
                                class="h-6 w-6 object-contain"
                            />
                            <Globe v-else class="size-6" />
                        </a>
                    </div>
                </div>

                <!-- Subscribe -->
                <div>
                    <h3 class="mb-6 text-lg font-semibold text-gray-900">
                        Subscribe for more updates
                    </h3>
                    <div
                        class="flex overflow-hidden rounded-lg border border-gray-300"
                    >
                        <input
                            type="email"
                            placeholder="Enter Email"
                            @input="adjustFontSize"
                            class="flex-1 truncate rounded-md rounded-r-none border-none bg-white p-4 focus:border-none focus:ring-0"
                        />

                        <button
                            @mouseenter="isHovered = true"
                            @mouseleave="isHovered = false"
                            :style="{
                                backgroundColor: isHovered
                                    ? props.siteLinks.theme_color + '80'
                                    : props.siteLinks.theme_color,
                            }"
                            @click="handleSubscribe"
                            class="cursor-pointer rounded-l-none px-6 py-2 text-white transition-colors"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <!-- Copyright -->
            <div class="mt-12 pt-8">
                <p class="text-center text-sm text-gray-600">
                    © 2025 {{ props.siteLinks.city_name }} All rights reserved.
                </p>
            </div>
        </div>
    </footer>
</template>
