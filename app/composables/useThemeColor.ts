export const useThemeColor = () => {
    const setThemeColor = (color: string) => {
        if (typeof window !== 'undefined' && typeof document !== 'undefined') {
            document.documentElement.style.setProperty('--lgu-primary', color)
        }
    }

    const getThemeColor = (): string => {
        if (typeof window !== 'undefined' && typeof document !== 'undefined') {
            return getComputedStyle(document.documentElement).getPropertyValue(
                '--lgu-primary'
            )
        }
        return ''
    }

    return {
        setThemeColor,
        getThemeColor,
    }
}
