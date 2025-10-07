export interface SiteSettings {
    city_name: string
    logo: string | null
    social_links: Array<{
        id: number
        name: string
        link: string
        icon: string
    }>
    theme_color: string
}

export interface ServicesData {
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

export interface FooterProps {
    siteLinks: SiteSettings
    services: ServicesData[]
}
