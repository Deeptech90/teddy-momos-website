import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const reviews = await prisma.review.findMany({
            where: { approved: true },
            orderBy: [
                { featured: 'desc' },
                { createdAt: 'desc' },
            ],
            take: 12,
        })

        return NextResponse.json(reviews)
    } catch (error) {
        console.error('Error fetching reviews:', error)
        return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { author, email, rating, title, text } = body

        // Validation
        if (!author || !rating || !text) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        if (rating < 1 || rating > 5) {
            return NextResponse.json(
                { error: 'Rating must be between 1 and 5' },
                { status: 400 }
            )
        }

        // Create review (requiring approval)
        const review = await prisma.review.create({
            data: {
                author,
                email,
                rating,
                title,
                text,
                approved: false, // Requires admin approval
            },
        })

        return NextResponse.json({
            message: 'Review submitted successfully. It will be published after approval.',
            review
        })
    } catch (error) {
        console.error('Error creating review:', error)
        return NextResponse.json(
            { error: 'Failed to submit review' },
            { status: 500 }
        )
    }
}
