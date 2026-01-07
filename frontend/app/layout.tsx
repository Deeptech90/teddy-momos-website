import type { Metadata } from 'next'
import { Poppins, Outfit } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-poppins',
    display: 'swap',
})

const outfit = Outfit({
    weight: ['400', '500', '600', '700', '800'],
    subsets: ['latin'],
    variable: '--font-outfit',
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Teddy Momos - Authentic Momos & Delicious Food',
    description: 'Experience the best momos in town at Teddy Momos. Fresh, delicious, and authentic. Order now for delivery or dine-in!',
    keywords: 'momos, restaurant, food delivery, dine-in, authentic momos, Teddy Momos',
    authors: [{ name: 'Teddy Momos' }],
    openGraph: {
        title: 'Teddy Momos - Authentic Momos & Delicious Food',
        description: 'Experience the best momos in town. Fresh, delicious, and authentic.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Teddy Momos',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Teddy Momos - Authentic Momos & Delicious Food',
        description: 'Experience the best momos in town. Fresh, delicious, and authentic.',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    viewport: {
        width: 'device-width',
        initialScale: 1,
        maximumScale: 5,
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
            <body className="font-sans antialiased">
                {children}
            </body>
        </html>
    )
}
