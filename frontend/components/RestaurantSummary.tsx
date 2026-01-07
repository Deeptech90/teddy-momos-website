'use client'

import { motion } from 'framer-motion'
import { MapPinIcon, ClockIcon, PhoneIcon } from '@heroicons/react/24/outline'

export default function RestaurantSummary() {
    const restaurantInfo = {
        address: 'Shop No. 15, Main Market, Sector 12, Delhi',
        phone: '+91 98765 43210',
        hours: {
            weekdays: '10:00 AM - 10:00 PM',
            weekends: '10:00 AM - 11:00 PM',
        },
        cuisine: ['Momos', 'Chinese', 'Fast Food'],
    }

    return (
        <section className="section bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Address */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="card-glass flex items-start gap-4"
                    >
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                            <MapPinIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2 text-gray-900">Location</h3>
                            <p className="text-gray-600">{restaurantInfo.address}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurantInfo.address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block"
                            >
                                Get Directions →
                            </a>
                        </div>
                    </motion.div>

                    {/* Hours */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="card-glass flex items-start gap-4"
                    >
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                            <ClockIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2 text-gray-900">Opening Hours</h3>
                            <p className="text-gray-600">
                                <span className="block">Mon-Fri: {restaurantInfo.hours.weekdays}</span>
                                <span className="block">Sat-Sun: {restaurantInfo.hours.weekends}</span>
                            </p>
                            <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                Open Now
                            </span>
                        </div>
                    </motion.div>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="card-glass flex items-start gap-4"
                    >
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                            <PhoneIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2 text-gray-900">Contact Us</h3>
                            <a
                                href={`tel:${restaurantInfo.phone}`}
                                className="text-gray-600 hover:text-primary-600 block mb-2"
                            >
                                {restaurantInfo.phone}
                            </a>
                            <div className="flex gap-2">
                                <a
                                    href={`tel:${restaurantInfo.phone}`}
                                    className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                                >
                                    📞 Call Now
                                </a>
                                <a
                                    href={`https://wa.me/${restaurantInfo.phone.replace(/[^0-9]/g, '')}?text=Hi! I'd like to know more about your menu`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                                >
                                    💬 WhatsApp
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Cuisine Tags */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-8 text-center"
                >
                    <div className="flex flex-wrap justify-center gap-3">
                        {restaurantInfo.cuisine.map((item) => (
                            <span
                                key={item}
                                className="px-4 py-2 bg-white border-2 border-primary-200 text-primary-700 rounded-full font-medium text-sm shadow-sm"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
