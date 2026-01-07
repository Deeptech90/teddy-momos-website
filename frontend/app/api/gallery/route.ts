import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const images = await prisma.galleryImage.findMany({
            where: { active: true },
            orderBy: { order: 'asc' },
        })

        return NextResponse.json(images)
    } catch (error) {
        console.error('Error fetching gallery:', error)
        return NextResponse.json({ error: 'Failed to fetch gallery' }, { status: 500 })
    }
}
