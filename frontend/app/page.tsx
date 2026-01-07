import Hero from '@/components/Hero'
import RestaurantSummary from '@/components/RestaurantSummary'
import Menu from '@/components/Menu'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import ContactSection from '@/components/ContactSection'
import MapEmbed from '@/components/MapEmbed'
import Footer from '@/components/Footer'
import { generateLocalBusinessSchema } from '@/lib/structuredData'

export default function Home() {
    return (
        <>
            {/* Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(generateLocalBusinessSchema()),
                }}
            />

            <main className="min-h-screen">
                {/* Hero Section */}
                <Hero />

                {/* Restaurant Info Summary */}
                <RestaurantSummary />

                {/* Menu Section */}
                <Menu />

                {/* Gallery Section */}
                <Gallery />

                {/* Reviews Section */}
                <Reviews />

                {/* Contact & Reservation Forms */}
                <ContactSection />

                {/* Google Maps */}
                <MapEmbed />

                {/* Footer */}
                <Footer />
            </main>
        </>
    )
}
