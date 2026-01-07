import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const reservationSchema = z.object({
    name: z.string().min(2),
    phone: z.string().min(10),
    email: z.string().email().optional().or(z.literal('')),
    date: z.string(),
    time: z.string(),
    partySize: z.number().min(1).max(20),
    specialReqs: z.string().optional(),
})

export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Validate input
        const validated = reservationSchema.parse(body)

        // Combine date and time
        const reservationDate = new Date(`${validated.date}T${validated.time}`)

        // Check if date is in the future
        if (reservationDate < new Date()) {
            return NextResponse.json(
                { error: 'Reservation date must be in the future' },
                { status: 400 }
            )
        }

        // Save to database
        const reservation = await prisma.reservation.create({
            data: {
                name: validated.name,
                phone: validated.phone,
                email: validated.email || null,
                date: reservationDate,
                time: validated.time,
                partySize: validated.partySize,
                specialReqs: validated.specialReqs || null,
                status: 'PENDING',
            },
        })

        // TODO: Send confirmation email and notification to restaurant

        return NextResponse.json({
            success: true,
            message: 'Reservation request received! We will confirm shortly.',
            reservation: {
                id: reservation.id,
                date: reservation.date,
                time: reservation.time,
            }
        })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Invalid input', details: error.errors },
                { status: 400 }
            )
        }

        console.error('Error creating reservation:', error)
        return NextResponse.json(
            { error: 'Failed to create reservation' },
            { status: 500 }
        )
    }
}
