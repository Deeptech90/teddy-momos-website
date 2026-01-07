'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
})

const reservationSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    phone: z.string().min(10, 'Phone number is required'),
    email: z.string().email().optional().or(z.literal('')),
    date: z.string().min(1, 'Date is required'),
    time: z.string().min(1, 'Time is required'),
    partySize: z.number().min(1, 'At least 1 person required').max(20, 'Maximum 20 people'),
    specialReqs: z.string().optional(),
})

type ContactForm = z.infer<typeof contactSchema>
type ReservationForm = z.infer<typeof reservationSchema>

export default function ContactSection() {
    const [activeTab, setActiveTab] = useState<'contact' | 'reservation'>('contact')
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const contactForm = useForm<ContactForm>({
        resolver: zodResolver(contactSchema),
    })

    const reservationForm = useForm<ReservationForm>({
        resolver: zodResolver(reservationSchema),
    })

    const onContactSubmit = async (data: ContactForm) => {
        setSubmitStatus('idle')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            if (res.ok) {
                setSubmitStatus('success')
                contactForm.reset()
                setTimeout(() => setSubmitStatus('idle'), 5000)
            } else {
                setSubmitStatus('error')
            }
        } catch {
            setSubmitStatus('error')
        }
    }

    const onReservationSubmit = async (data: ReservationForm) => {
        setSubmitStatus('idle')
        try {
            const res = await fetch('/api/reservations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            if (res.ok) {
                setSubmitStatus('success')
                reservationForm.reset()
                setTimeout(() => setSubmitStatus('idle'), 5000)
            } else {
                setSubmitStatus('error')
            }
        } catch {
            setSubmitStatus('error')
        }
    }

    return (
        <section id="contact" className="section">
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
                        Get in <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Have a question or want to reserve a table? We'd love to hear from you!
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {/* Tabs */}
                    <div className="flex gap-4 mb-8 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('contact')}
                            className={`pb-4 px-6 font-semibold transition-all ${activeTab === 'contact'
                                    ? 'border-b-2 border-primary-500 text-primary-600'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            📧 Contact Us
                        </button>
                        <button
                            onClick={() => setActiveTab('reservation')}
                            className={`pb-4 px-6 font-semibold transition-all ${activeTab === 'reservation'
                                    ? 'border-b-2 border-primary-500 text-primary-600'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            🍽️ Reserve Table
                        </button>
                    </div>

                    {/* Contact Form */}
                    {activeTab === 'contact' && (
                        <motion.form
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                            onSubmit={contactForm.handleSubmit(onContactSubmit)}
                            className="card space-y-6"
                        >
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Name *
                                </label>
                                <input
                                    {...contactForm.register('name')}
                                    type="text"
                                    id="name"
                                    className={`input ${contactForm.formState.errors.name ? 'input-error' : ''}`}
                                    placeholder="Your name"
                                />
                                {contactForm.formState.errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{contactForm.formState.errors.name.message}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    {...contactForm.register('email')}
                                    type="email"
                                    id="email"
                                    className={`input ${contactForm.formState.errors.email ? 'input-error' : ''}`}
                                    placeholder="your.email@example.com"
                                />
                                {contactForm.formState.errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{contactForm.formState.errors.email.message}</p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone *
                                </label>
                                <input
                                    {...contactForm.register('phone')}
                                    type="tel"
                                    id="phone"
                                    className={`input ${contactForm.formState.errors.phone ? 'input-error' : ''}`}
                                    placeholder="+91 98765 43210"
                                />
                                {contactForm.formState.errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{contactForm.formState.errors.phone.message}</p>
                                )}
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    {...contactForm.register('message')}
                                    id="message"
                                    rows={5}
                                    className={`input ${contactForm.formState.errors.message ? 'input-error' : ''}`}
                                    placeholder="Your message..."
                                />
                                {contactForm.formState.errors.message && (
                                    <p className="text-red-500 text-sm mt-1">{contactForm.formState.errors.message.message}</p>
                                )}
                            </div>

                            {/* Submit */}
                            <button type="submit" className="btn-primary w-full">
                                Send Message
                            </button>

                            {/* Status */}
                            {submitStatus === 'success' && (
                                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                                    ✅ Message sent successfully! We'll get back to you soon.
                                </div>
                            )}
                            {submitStatus === 'error' && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                                    ❌ Failed to send message. Please try again.
                                </div>
                            )}
                        </motion.form>
                    )}

                    {/* Reservation Form */}
                    {activeTab === 'reservation' && (
                        <motion.form
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                            onSubmit={reservationForm.handleSubmit(onReservationSubmit)}
                            className="card space-y-6"
                        >
                            {/* Name */}
                            <div>
                                <label htmlFor="res-name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Name *
                                </label>
                                <input
                                    {...reservationForm.register('name')}
                                    type="text"
                                    id="res-name"
                                    className="input"
                                    placeholder="Your name"
                                />
                                {reservationForm.formState.errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{reservationForm.formState.errors.name.message}</p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label htmlFor="res-phone" className="block text-sm font-medium text-gray-700 mb-2">
                                    Phone *
                                </label>
                                <input
                                    {...reservationForm.register('phone')}
                                    type="tel"
                                    id="res-phone"
                                    className="input"
                                    placeholder="+91 98765 43210"
                                />
                                {reservationForm.formState.errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">{reservationForm.formState.errors.phone.message}</p>
                                )}
                            </div>

                            {/* Date & Time */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                                        Date *
                                    </label>
                                    <input
                                        {...reservationForm.register('date')}
                                        type="date"
                                        id="date"
                                        className="input"
                                    />
                                    {reservationForm.formState.errors.date && (
                                        <p className="text-red-500 text-sm mt-1">{reservationForm.formState.errors.date.message}</p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                                        Time *
                                    </label>
                                    <input
                                        {...reservationForm.register('time')}
                                        type="time"
                                        id="time"
                                        className="input"
                                    />
                                    {reservationForm.formState.errors.time && (
                                        <p className="text-red-500 text-sm mt-1">{reservationForm.formState.errors.time.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* Party Size */}
                            <div>
                                <label htmlFor="partySize" className="block text-sm font-medium text-gray-700 mb-2">
                                    Number of Guests *
                                </label>
                                <input
                                    {...reservationForm.register('partySize', { valueAsNumber: true })}
                                    type="number"
                                    id="partySize"
                                    min="1"
                                    max="20"
                                    className="input"
                                    placeholder="2"
                                />
                                {reservationForm.formState.errors.partySize && (
                                    <p className="text-red-500 text-sm mt-1">{reservationForm.formState.errors.partySize.message}</p>
                                )}
                            </div>

                            {/* Special Requests */}
                            <div>
                                <label htmlFor="specialReqs" className="block text-sm font-medium text-gray-700 mb-2">
                                    Special Requests (Optional)
                                </label>
                                <textarea
                                    {...reservationForm.register('specialReqs')}
                                    id="specialReqs"
                                    rows={3}
                                    className="input"
                                    placeholder="Any special requirements..."
                                />
                            </div>

                            {/* Submit */}
                            <button type="submit" className="btn-primary w-full">
                                Reserve Table
                            </button>

                            {/* Status */}
                            {submitStatus === 'success' && (
                                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                                    ✅ Reservation request received! We'll confirm shortly.
                                </div>
                            )}
                            {submitStatus === 'error' && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                                    ❌ Failed to submit reservation. Please try again.
                                </div>
                            )}
                        </motion.form>
                    )}
                </div>
            </div>
        </section>
    )
}
