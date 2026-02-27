import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6 group">
                            <div className="bg-white/10 p-2.5 rounded-xl group-hover:bg-accent transition-colors">
                                <Plane className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-display font-bold tracking-tight">VoyageCo</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Crafting unforgettable journeys for the modern adventurer. Discover the world with us, one story at a time.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-white">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
                            <li><Link to="/packages" className="hover:text-white transition-colors">Packages</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-white">Support</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display font-bold text-lg mb-6 text-white">Connect With Us</h3>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-accent transition-all duration-300 hover:-translate-y-1">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-accent transition-all duration-300 hover:-translate-y-1">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-accent transition-all duration-300 hover:-translate-y-1">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-accent transition-all duration-300 hover:-translate-y-1">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                        <div className="mt-8">
                            <h4 className="text-sm font-medium mb-3 text-gray-300">Subscribe to our newsletter</h4>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                                />
                                <button className="bg-accent hover:bg-orange-700 px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-lg hover:shadow-orange-900/20">
                                    Go
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} VoyageCo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
