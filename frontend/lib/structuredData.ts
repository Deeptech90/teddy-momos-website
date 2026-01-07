export function generateLocalBusinessSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: 'Teddy Momos',
        image: 'https://teddymomos.com/images/hero.jpg',
        '@id': 'https://teddymomos.com',
        url: 'https://teddymomos.com',
        telephone: '+919876543210',
        priceRange: '₹₹',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Shop No. 15, Main Market, Sector 12',
            addressLocality: 'Delhi',
            addressRegion: 'Delhi',
            postalCode: '110001',
            addressCountry: 'IN',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 28.6139,
            longitude: 77.2090,
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '10:00',
                closes: '22:00',
            },
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Saturday', 'Sunday'],
                opens: '10:00',
                closes: '23:00',
            },
        ],
        servesCuisine: ['Momos', 'Chinese', 'Fast Food'],
        acceptsReservations: true,
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: '150',
        },
    }
}
