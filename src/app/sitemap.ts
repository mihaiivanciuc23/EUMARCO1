import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://eumarco.com'

    // Define static routes
    const routes = [
        '',
        '/listings',
        '/packages',
        '/login',
        '/register',
        '/contact',
        '/advertise',
        '/future-vision',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    return [...routes]
}
