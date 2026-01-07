import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const contactSchema = z.object({
    name: z.string().min(2),
    email: z.string().email().optional().or(z.literal('')),
    phone: z.string().min(10),
    message: z.string().min(10),
})

export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Validate input
        const validated = contactSchema.parse(body)

        // Save to database
        const message = await prisma.contactMessage.create({
            data: {
                name: validated.name,
                email: validated.email || null,
                phone: validated.phone,
                message: validated.message,
            },
        })

        // TODO: Send email notification to restaurant owner

        return NextResponse.json({
            success: true,
            message: 'Your message has been sent successfully!'
        })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Invalid input', details: error.errors },
                { status: 400 }
            )
        }

        console.error('Error saving contact message:', error)
        return NextResponse.json(
            { error: 'Failed to send message' },
            { status: 500 }
        )
    }
}
