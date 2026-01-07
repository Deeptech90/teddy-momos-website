'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.jpg"
                    alt="Delicious Teddy Momos"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 container-custom text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Logo */}
                    <div className="mb-8 flex justify-center">
                        <div className="relative w-32 h-32 md:w-40 md:h-40">
                            <Image
                                src="/images/logo.png"
                                alt="Teddy Momos Logo"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 drop-shadow-lg">
                        Welcome to{' '}
                        <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                            Teddy Momos
                        </span>
                    </h1>

                    {/* Tagline */}
                    <p className="text-xl md:text-2xl mb-8 font-medium text-gray-200 max-w-2xl mx-auto">
                        Experience authentic flavors with every bite. Fresh, delicious, and made with love.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scrollToSection('menu')}
                            className="btn-primary text-lg px-8 py-4 w-full sm:w-auto"
                        >
                            🍽️ View Menu
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scrollToSection('contact')}
                            className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto"
                        >
                            📞 Reserve Table
                        </motion.button>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/1234567890?text=Hi! I'd like to order from Teddy Momos"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4 w-full sm:w-auto"
                        >
                            💬 Order on WhatsApp
                        </motion.a>
                    </div>

                    {/* Trust Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isVisible ? 1 : 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="mt-12 flex flex-wrap justify-center gap-6 text-sm"
                    >
                        <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
                            <span className="text-2xl">⭐</span>
                            <span className="font-semibold">4.8/5 Rating</span>
                        </div>
                        <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
                            <span className="text-2xl">🚚</span>
                            <span className="font-semibold">Fast Delivery</span>
                        </div>
                        <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
                            <span className="text-2xl">🌱</span>
                            <span className="font-semibold">Fresh Ingredients</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
            >
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-white rounded-full mt-2" />
                </div>
            </motion.div>
        </section>
    )
}
