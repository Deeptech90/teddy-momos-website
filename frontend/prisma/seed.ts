import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting database seed...')

    // Create restaurant info
    const restaurant = await prisma.restaurant.upsert({
        where: { slug: 'teddy-momos' },
        update: {},
        create: {
            name: 'Teddy Momos',
            slug: 'teddy-momos',
            tagline: 'Authentic Momos & Delicious Food',
            description:
                'Experience the best momos in town. Fresh ingredients, authentic flavors, and made with love. We serve a variety of momos, noodles, and rice dishes.',
            address: 'Shop No. 15, Main Market, Sector 12, Delhi',
            city: 'Delhi',
            state: 'Delhi',
            zipCode: '110001',
            latitude: 28.6139,
            longitude: 77.2090,
            phone: '+91 98765 43210',
            email: 'info@teddymomos.com',
            whatsapp: '+919876543210',
            hours: {
                monday: { open: '10:00', close: '22:00' },
                tuesday: { open: '10:00', close: '22:00' },
                wednesday: { open: '10:00', close: '22:00' },
                thursday: { open: '10:00', close: '22:00' },
                friday: { open: '10:00', close: '22:00' },
                saturday: { open: '10:00', close: '23:00' },
                sunday: { open: '10:00', close: '23:00' },
            },
            facebook: 'https://facebook.com/teddymomos',
            instagram: 'https://instagram.com/teddymomos',
            metaTitle: 'Teddy Momos - Best Momos in Delhi',
            metaDesc: 'Authentic and delicious momos in Delhi. Fresh ingredients, great taste. Order now!',
        },
    })
    console.log('✅ Created restaurant:', restaurant.name)

    // Create admin user
    const hashedPassword = await hashPassword('admin123')
    const admin = await prisma.user.upsert({
        where: { email: 'admin@teddymomos.com' },
        update: {},
        create: {
            email: 'admin@teddymomos.com',
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN',
            active: true,
        },
    })
    console.log('✅ Created admin user:', admin.email, '/ password: admin123')

    // Create menu categories
    const categories = [
        { name: '🥟 Momos', description: 'Our signature momos', order: 1 },
        { name: '🍜 Noodles', description: 'Asian style noodles', order: 2 },
        { name: '🍚 Rice', description: 'Fried rice varieties', order: 3 },
        { name: '🍲 Soups', description: 'Hot and delicious soups', order: 4 },
    ]

    const createdCategories = []
    for (const cat of categories) {
        const category = await prisma.menuCategory.create({ data: cat })
        createdCategories.push(category)
        console.log('✅ Created category:', category.name)
    }

    // Create menu items
    const menuItems = [
        {
            title: 'Chicken Momos',
            description: 'Steamed dumplings filled with juicy chicken and aromatic spices',
            prices: { half: 100, full: 180 },
            categoryId: createdCategories[0].id,
            is Veg: false,
            isSpicy: false,
            featured: true,
        },
        {
            title: 'Veg Momos',
            description: 'Fresh vegetable momos with special house sauce',
            prices: { half: 80, full: 150 },
            categoryId: createdCategories[0].id,
            isVeg: true,
            isSpicy: false,
            featured: true,
        },
        {
            title: 'Paneer Momos',
            description: 'Cottage cheese momos with herbs and spices',
            prices: { half: 90, full: 170 },
            categoryId: createdCategories[0].id,
            isVeg: true,
            isSpicy: false,
            featured: false,
        },
        {
            title: 'Hakka Noodles',
            description: 'Classic stir-fried noodles with vegetables',
            prices: { regular: 120 },
            categoryId: createdCategories[1].id,
            isVeg: true,
            isSpicy: false,
            featured: false,
        },
        {
            title: 'Schezwan Noodles',
            description: 'Spicy noodles with Schezwan sauce',
            prices: { regular: 140 },
            categoryId: createdCategories[1].id,
            isVeg: true,
            isSpicy: true,
            featured: false,
        },
        {
            title: 'Veg Fried Rice',
            description: 'Mixed vegetable fried rice',
            prices: { regular: 110 },
            categoryId: createdCategories[2].id,
            isVeg: true,
            isSpicy: false,
            featured: false,
        },
    ]

    for (const item of menuItems) {
        const menuItem = await prisma.menuItem.create({ data: item })
        console.log('✅ Created menu item:', menuItem.title)
    }

    // Create sample reviews
    const reviews = [
        {
            author: 'Priya Sharma',
            rating: 5,
            title: 'Best Momos in Town!',
            text: 'Absolutely love the chicken momos here! The filling is juicy and flavorful.',
            approved: true,
            featured: true,
        },
        {
            author: 'Rahul Verma',
            rating: 5,
            title: 'Amazing Food Quality',
            text: 'Been coming here for months now. The quality is always consistent.',
            approved: true,
            featured: false,
        },
        {
            author: 'Anjali Gupta',
            rating: 4,
            title: 'Great Experience',
            text: 'Really enjoyed the food and ambiance. Will definitely visit again.',
            approved: true,
            featured: false,
        },
    ]

    for (const review of reviews) {
        const created = await prisma.review.create({ data: review })
        console.log('✅ Created review by:', created.author)
    }

    console.log('🎉 Database seeded successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
