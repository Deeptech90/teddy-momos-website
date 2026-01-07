'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

interface GalleryImage {
    id: string
    url: string
    caption: string | null
    altText: string
}

export default function Gallery() {
    const [images, setImages] = useState<GalleryImage[]>([])
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [lightboxIndex, setLightboxIndex] = useState(0)

    useEffect(() => {
        // Fetch gallery from API
        fetch('/api/gallery')
            .then((res) => res.json())
            .then((data) => setImages(data))
            .catch(() => {
                // Demo data
                setImages(getDemoGallery())
            })
    }, [])

    const openLightbox = (index: number) => {
        setLightboxIndex(index)
        setLightboxOpen(true)
    }

    const lightboxSlides = images.map((img) => ({
        src: img.url,
        alt: img.altText,
        title: img.caption || undefined,
    }))

    return (
        <section id="gallery" className="section">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="heading-2 mb-4">
                        Photo <span className="gradient-text">Gallery</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Take a visual journey through our restaurant and delicious offerings
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="gallery-item"
                            onClick={() => openLightbox(index)}
                        >
                            <div className="relative aspect-square">
                                <Image
                                    src={image.url}
                                    alt={image.altText}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                                    <span className="opacity-0 hover:opacity-100 text-white font-semibold text-lg">
                                        View Image
                                    </span>
                                </div>
                            </div>
                            {image.caption && (
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                    <p className="text-white text-sm">{image.caption}</p>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Lightbox */}
                <Lightbox
                    open={lightboxOpen}
                    close={() => setLightboxOpen(false)}
                    slides={lightboxSlides}
                    index={lightboxIndex}
                />
            </div>
        </section>
    )
}

function getDemoGallery(): GalleryImage[] {
    return Array.from({ length: 9 }, (_, i) => ({
        id: `${i + 1}`,
        url: `/images/gallery/photo-${i + 1}.jpg`,
        caption: `Delicious food at Teddy Momos`,
        altText: `Teddy Momos food photo ${i + 1}`,
    }))
}
