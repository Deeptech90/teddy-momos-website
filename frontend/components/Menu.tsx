'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

interface MenuItem {
    id: string
    title: string
    description: string | null
    prices: { half?: number; full?: number; regular?: number }
    image: string | null
    isVeg: boolean
    isSpicy: boolean
    featured: boolean
}

interface MenuCategory {
    id: string
    name: string
    description: string | null
    items: MenuItem[]
}

export default function Menu() {
    const [categories, setCategories] = useState<MenuCategory[]>([])
    const [activeCategory, setActiveCategory] = useState<string>('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch menu data from API
        fetch('/api/menu')
            .then((res) => res.json())
            .then((data) => {
                setCategories(data)
                if (data.length > 0) {
                    setActiveCategory(data[0].id)
                }
                setLoading(false)
            })
            .catch(() => {
                // Use demo data if API fails
                const demoData = getDemoMenu()
                setCategories(demoData)
                if (demoData.length > 0) {
                    setActiveCategory(demoData[0].id)
                }
                setLoading(false)
            })
    }, [])

    const activeItems = categories.find((cat) => cat.id === activeCategory)?.items || []

    if (loading) {
        return (
            <section id="menu" className="section section-light">
                <div className="container-custom text-center">
                    <div className="animate-pulse">Loading menu...</div>
                </div>
            </section>
        )
    }

    return (
        <section id="menu" className="section section-light">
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
                        Our <span className="gradient-text">Delicious Menu</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Explore our mouthwatering selection of authentic momos and more. All items are freshly prepared with love!
                    </p>
                </motion.div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.id)}
                            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeCategory === category.id
                                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                                }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Menu Items Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {activeItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="menu-item group"
                            >
                                {/* Item Image */}
                                <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                                    <Image
                                        src={item.image || '/images/placeholder-food.jpg'}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    {item.featured && (
                                        <span className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                                            ⭐ Popular
                                        </span>
                                    )}
                                    <div className="absolute top-2 left-2 flex gap-2">
                                        {item.isVeg && (
                                            <span className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
                                                🌱
                                            </span>
                                        )}
                                        {item.isSpicy && (
                                            <span className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs border-2 border-white">
                                                🌶️
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Item Info */}
                                <div>
                                    <h3 className="font-display text-xl font-bold mb-2 text-gray-900">
                                        {item.title}
                                    </h3>
                                    {item.description && (
                                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                                    )}

                                    {/* Pricing */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-2">
                                            {item.prices.half && (
                                                <span className="price-tag">Half: ₹{item.prices.half}</span>
                                            )}
                                            {item.prices.full && (
                                                <span className="price-tag">Full: ₹{item.prices.full}</span>
                                            )}
                                            {item.prices.regular && (
                                                <span className="price-tag">₹{item.prices.regular}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    )
}

// Demo menu data (fallback)
function getDemoMenu(): MenuCategory[] {
    return [
        {
            id: '1',
            name: '🥟 Momos',
            description: 'Our signature momos',
            items: [
                {
                    id: '1',
                    title: 'Chicken Momos',
                    description: 'Steamed dumplings filled with juicy chicken and aromatic spices',
                    prices: { half: 100, full: 180 },
                    image: '/images/menu/chicken-momos.jpg',
                    isVeg: false,
                    isSpicy: false,
                    featured: true,
                },
                {
                    id: '2',
                    title: 'Veg Momos',
                    description: 'Fresh vegetable momos with special house sauce',
                    prices: { half: 80, full: 150 },
                    image: '/images/menu/veg-momos.jpg',
                    isVeg: true,
                    isSpicy: false,
                    featured: true,
                },
                {
                    id: '3',
                    title: 'Paneer Momos',
                    description: 'Cottage cheese momos with herbs and spices',
                    prices: { half: 90, full: 170 },
                    image: '/images/menu/paneer-momos.jpg',
                    isVeg: true,
                    isSpicy: false,
                    featured: false,
                },
            ],
        },
        {
            id: '2',
            name: '🍜 Noodles',
            description: 'Asian style noodles',
            items: [
                {
                    id: '4',
                    title: 'Hakka Noodles',
                    description: 'Classic stir-fried noodles with vegetables',
                    prices: { regular: 120 },
                    image: '/images/menu/hakka-noodles.jpg',
                    isVeg: true,
                    isSpicy: false,
                    featured: false,
                },
                {
                    id: '5',
                    title: 'Schezwan Noodles',
                    description: 'Spicy noodles with Schezwan sauce',
                    prices: { regular: 140 },
                    image: '/images/menu/schezwan-noodles.jpg',
                    isVeg: true,
                    isSpicy: true,
                    featured: false,
                },
            ],
        },
        {
            id: '3',
            name: '🍚 Rice',
            description: 'Fried rice varieties',
            items: [
                {
                    id: '6',
                    title: 'Veg Fried Rice',
                    description: 'Mixed vegetable fried rice',
                    prices: { regular: 110 },
                    image: '/images/menu/veg-fried-rice.jpg',
                    isVeg: true,
                    isSpicy: false,
                    featured: false,
                },
            ],
        },
    ]
}
