'use client'

export default function MapEmbed() {
    // Replace with actual coordinates
    const address = 'Shop No. 15, Main Market, Sector 12, Delhi'
    const encodedAddress = encodeURIComponent(address)

    return (
        <section className="section-dark">
            <div className="container-custom">
                <h2 className="heading-2 mb-8 text-center text-white">
                    Find <span className="gradient-text">Us</span>
                </h2>

                <div className="rounded-xl overflow-hidden shadow-2xl">
                    <iframe
                        src={`https://www.google.com/maps?q=${encodedAddress}&output=embed`}
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Teddy Momos Location"
                    />
                </div>

                <div className="text-center mt-6">
                    <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-block"
                    >
                        🗺️ Get Directions
                    </a>
                </div>
            </div>
        </section>
    )
}
