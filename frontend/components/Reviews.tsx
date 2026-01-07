'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { StarIcon as StarOutline } from '@heroicons/react/24/outline'

interface Review {
    id: string
    author: string
    rating: number
    title: string | null
    text: string
    createdAt: string
}

export default function Reviews() {
    const [reviews, setReviews] = useState<Review[]>([])
    const [averageRating, setAverageRating] = useState(0)

    useEffect(() => {
        // Fetch reviews from API
        fetch('/api/reviews')
            .then((res) => res.json())
            .then((data) => {
                setReviews(data)
                if (data.length > 0) {
                    const avg = data.reduce((sum: number, r: Review) => sum + r.rating, 0) / data.length
                    setAverageRating(avg)
                }
            })
            .catch(() => {
                // Demo data
                const demo = getDemoReviews()
                setReviews(demo)
                const avg = demo.reduce((sum, r) => sum + r.rating, 0) / demo.length
                setAverageRating(avg)
            })
    }, [])

    return (
        <section id="reviews" className="section section-light">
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
                        Customer <span className="gradient-text">Reviews</span>
                    </h2>
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="flex">
                            {renderStars(averageRating)}
                        </div>
                        <span className="text-2xl font-bold text-gray-900">
                            {averageRating.toFixed(1)}
                        </span>
                        <span className="text-gray-600">
                            ({reviews.length} reviews)
                        </span>
                    </div>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        See what our happy customers have to say about us!
                    </p>
                </motion.div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="card"
                        >
                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex">
                                    {renderStars(review.rating)}
                                </div>
                                <span className="text-sm text-gray-500">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            {/* Title */}
                            {review.title && (
                                <h3 className="font-bold text-lg mb-2 text-gray-900">{review.title}</h3>
                            )}

                            {/* Review Text */}
                            <p className="text-gray-600 mb-4 line-clamp-4">{review.text}</p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold">
                                    {review.author.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">{review.author}</p>
                                    <p className="text-sm text-gray-500">Verified Customer</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA to leave review */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <a
                        href="#contact"
                        className="btn-outline inline-block"
                    >
                        Write a Review
                    </a>
                </motion.div>
            </div>
        </section>
    )
}

function renderStars(rating: number) {
    return Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.floor(rating)
        return filled ? (
            <StarIcon key={i} className="w-5 h-5 star-filled" />
        ) : (
            <StarOutline key={i} className="w-5 h-5 star-empty" />
        )
    })
}

function getDemoReviews(): Review[] {
    return [
        {
            id: '1',
            author: 'Priya Sharma',
            rating: 5,
            title: 'Best Momos in Town!',
            text: 'Absolutely love the chicken momos here! The filling is juicy and flavorful. The service is quick and staff is very friendly. Highly recommended!',
            createdAt: new Date('2024-01-15').toISOString(),
        },
        {
            id: '2',
            author: 'Rahul Verma',
            rating: 5,
            title: 'Amazing Food Quality',
            text: 'Been coming here for months now. The quality is always consistent and the taste is authentic. Their schezwan momos are my favorite!',
            createdAt: new Date('2024-01-10').toISOString(),
        },
        {
            id: '3',
            author: 'Anjali Gupta',
            rating: 4,
            title: 'Great Experience',
            text: 'Really enjoyed the food and ambiance. The veg momos were fresh and delicious. Will definitely visit again with family.',
            createdAt: new Date('2024-01-05').toISOString(),
        },
        {
            id: '4',
            author: 'Vikram Singh',
            rating: 5,
            title: 'Must Try!',
            text: 'If you love momos, this is the place to be. Every variety is amazing. The paneer momos are especially delicious!',
            createdAt: new Date('2024-01-02').toISOString(),
        },
        {
            id: '5',
            author: 'Neha Patel',
            rating: 5,
            title: 'Perfect Delivery',
            text: 'Ordered online multiple times. Food always arrives hot and fresh. The packaging is also very good. Great job!',
            createdAt: new Date('2023-12-28').toISOString(),
        },
        {
            id: '6',
            author: 'Amit Kumar',
            rating: 4,
            title: 'Value for Money',
            text: 'Good portion sizes and reasonable prices. The taste is authentic and the service is fast. Definitely value for money!',
            createdAt: new Date('2023-12-20').toISOString(),
        },
    ]
}
