'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
    id: string
    name: string
    email: string
    role: string
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check authentication
        fetch('/api/auth/me')
            .then((res) => {
                if (!res.ok) throw new Error('Not authenticated')
                return res.json()
            })
            .then((data) => {
                setUser(data.user)
                setLoading(false)
            })
            .catch(() => {
                router.push('/admin/login')
            })
    }, [router])

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' })
        router.push('/admin/login')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4" />
                    <p>Loading...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Top Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-primary-600">
                                Teddy Momos Admin
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                                👤 {user?.name} ({user?.role})
                            </span>
                            <button
                                onClick={handleLogout}
                                className="text-sm text-red-600 hover:text-red-700"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Sidebar + Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex gap-8">
                    {/* Sidebar */}
                    <aside className="w-64 flex-shrink-0">
                        <nav className="bg-white rounded-lg shadow p-4 space-y-2">
                            <NavLink href="/admin/dashboard">📊 Dashboard</NavLink>
                            <NavLink href="/admin/menu">🍽️ Menu</NavLink>
                            <NavLink href="/admin/gallery">🖼️ Gallery</NavLink>
                            <NavLink href="/admin/reservations">📅 Reservations</NavLink>
                            <NavLink href="/admin/messages">💬 Messages</NavLink>
                            <NavLink href="/admin/reviews">⭐ Reviews</NavLink>
                            <NavLink href="/admin/content">📝 Content</NavLink>
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a
            href={href}
            className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
        >
            {children}
        </a>
    )
}
