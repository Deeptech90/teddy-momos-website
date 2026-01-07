export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="font-display text-xl font-bold mb-4">Teddy Momos</h3>
                        <p className="text-gray-400 text-sm">
                            Serving authentic and delicious momos with love since 2023. Fresh ingredients, amazing taste!
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#menu" className="text-gray-400 hover:text-white transition-colors">
                                    Menu
                                </a>
                            </li>
                            <li>
                                <a href="#gallery" className="text-gray-400 hover:text-white transition-colors">
                                    Gallery
                                </a>
                            </li>
                            <li>
                                <a href="#reviews" className="text-gray-400 hover:text-white transition-colors">
                                    Reviews
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>📍 Shop No. 15, Main Market</li>
                            <li>📞 +91 98765 43210</li>
                            <li>✉️ info@teddymomos.com</li>
                            <li>🕐 10:00 AM - 10:00 PM</li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 className="font-display text-lg font-bold mb-4">Follow Us</h3>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                                aria-label="Facebook"
                            >
                                📘
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                                aria-label="Instagram"
                            >
                                📷
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                                aria-label="Twitter"
                            >
                                🐦
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Teddy Momos. All rights reserved.</p>
                    <p className="mt-2">
                        Built with ❤️ by <a href="#" className="text-primary-400 hover:text-primary-300">Antigravity AI</a>
                    </p>
                </div>
            </div>
        </footer>
    )
}
