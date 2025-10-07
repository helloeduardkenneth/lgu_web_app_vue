// Site Links - Types
export interface SocialLink {
    id: number
    name: string
    link: string
    icon: string
}

export interface SiteSettingsData {
    city_name: string
    logo: string | null // Changed to match footer.types.ts
    theme_color: string
    social_links: SocialLink[]
}

// Services - Types
export interface ServiceData {
    id: number
    name: string
    slug: string
    category: string
    description: string
    icon: string
    text_color: string
    button_class: string
    link: string
}
