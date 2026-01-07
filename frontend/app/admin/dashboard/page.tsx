'use client'

import { useEffect, useState } from 'react'

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        pendingReservations: 0,
        unreadMessages: 0,
        pendingReviews: 0,
        totalMenuItems: 0,
        galleryImages: 0,
    })

    useEffect(() => {
        // Fetch dashboard stats
        fetch('/api/admin/stats')
            .then((res) => res.json())
            .then((data) => setStats(data))
            .catch(() => {
                // Demo data
                setStats({
                    pendingReservations: 5,
                    unreadMessages: 12,
                    pendingReviews: 3,
                    totalMenuItems: 24,
                    galleryImages: 48,
                })
            })
    }, [])

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard
                    title="Pending Reservations"
                    value={stats.pendingReservations}
                    icon="📅"
                    color="blue"
                    href="/admin/reservations"
                />
                <StatCard
                    title="Unread Messages"
                    value={stats.unreadMessages}
                    icon="💬"
                    color="green"
                    href="/admin/messages"
                />
                <StatCard
                    title="Pending Reviews"
                    value={stats.pendingReviews}
                    icon="⭐"
                    color="yellow"
                    href="/admin/reviews"
                />
                <StatCard
                    title="Menu Items"
                    value={stats.totalMenuItems}
                    icon="🍽️"
                    color="orange"
                    href="/admin/menu"
                />
                <StatCard
                    title="Gallery Photos"
                    value={stats.galleryImages}
                    icon="🖼️"
                    color="purple"
                    href="/admin/gallery"
                />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <QuickAction href="/admin/menu" icon="➕" label="Add Menu Item" />
                    <QuickAction href="/admin/gallery" icon="📸" label="Upload Photos" />
                    <QuickAction href="/admin/content" icon="✏️" label="Edit Content" />
                    <QuickAction href="/" icon="👁️" label="View Website" target="_blank" />
                </div>
            </div>
        </div>
    )
}

function StatCard({
    title,
    value,
    icon,
    color,
    href,
}: {
    title: string
    value: number
    icon: string
    color: string
    href: string
}) {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600',
        green: 'from-green-500 to-green-600',
        yellow: 'from-yellow-500 to-yellow-600',
        orange: 'from-orange-500 to-orange-600',
        purple: 'from-purple-500 to-purple-600',
    }

    return (
        <a
            href={href}
            className={`bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} text-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1`}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-white/80 text-sm">{title}</p>
                    <p className="text-4xl font-bold mt-2">{value}</p>
                </div>
                <div className="text-5xl opacity-80">{icon}</div>
            </div>
        </a>
    )
}

function QuickAction({
    href,
    icon,
    label,
    target,
}: {
    href: string
    icon: string
    label: string
    target?: string
}) {
    return (
        <a
            href={href}
            target={target}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
        >
            <span className="text-2xl">{icon}</span>
            <span className="font-medium text-gray-700">{label}</span>
        </a>
    )
}
