import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Destinations = () => {
    const destinations = [
        {
            title: "Tropical Paradise",
            location: "Bali, Indonesia",
            description: "Exotic beaches, vibrant culture, and serene landscapes.",
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Alpine Adventure",
            location: "Swiss Alps",
            description: "Majestic mountains, ski resorts, and cozy mountain lodges.",
            image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        },
        {
            title: "Historical Journey",
            location: "Rome, Italy",
            description: "Ancient ruins, Renaissance art, and culinary delights.",
            image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        }
    ];

    return (
        <Section className="bg-gray-50">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div className="mb-6 md:mb-0">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-display font-bold text-primary mb-2"
                    >
                        FEATURED DESTINATIONS
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-500"
                    >
                        Explore our handpicked destinations around the globe.
                    </motion.p>
                </div>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <Button variant="outline">View All Destinations</Button>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {destinations.map((dest, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="h-full flex flex-col bg-white border-0 shadow-lg hover:shadow-premium transition-all duration-500 group">
                            <div className="h-80 overflow-hidden relative">
                                <img
                                    src={dest.image}
                                    alt={dest.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-primary flex items-center gap-1.5 shadow-sm">
                                    <MapPin className="w-3.5 h-3.5 text-accent" /> {dest.location}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <div className="p-8 flex flex-col flex-grow relative">
                                <h3 className="text-2xl font-display font-bold text-primary mb-3">{dest.title}</h3>
                                <p className="text-bg-text-light mb-8 flex-grow leading-relaxed line-clamp-3">{dest.description}</p>
                                <Button className="w-full bg-primary hover:bg-primary-light text-white py-4 shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1">
                                    View Package
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};

export default Destinations;
