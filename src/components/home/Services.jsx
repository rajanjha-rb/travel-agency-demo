import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, Landmark, Star, ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Services = () => {
    const services = [
        {
            title: "Adventure Tours",
            description: "Thrilling expeditions for adrenaline seekers, from mountain treks to water sports.",
            icon: <Mountain className="w-12 h-12 text-secondary" />,
            color: "bg-blue-50"
        },
        {
            title: "Cultural Immersion",
            description: "Authentic cultural experiences that connect you with local traditions and heritage.",
            icon: <Landmark className="w-12 h-12 text-secondary" />,
            color: "bg-orange-50"
        },
        {
            title: "Luxury Getaways",
            description: "Premium accommodations and exclusive experiences for the discerning traveler.",
            icon: <Star className="w-12 h-12 text-secondary" />,
            color: "bg-teal-50"
        }
    ];

    return (
        <Section className="bg-white">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-display font-bold text-primary mb-4"
                >
                    OUR TRAVEL EXPERIENCES
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-500 max-w-2xl mx-auto"
                >
                    Curated travel solutions designed for every type of adventurer.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                    >
                        <Card className="h-full border border-gray-100 hover:border-primary/5 p-8 flex flex-col items-center text-center hover:shadow-premium transition-all duration-500 group">
                            <div className={`p-5 rounded-2xl ${service.color} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-display font-bold text-primary mb-4">{service.title}</h3>
                            <p className="text-bg-text-light mb-8 flex-grow leading-relaxed">
                                {service.description}
                            </p>
                            <Button variant="ghost" className="group/btn flex items-center gap-2 text-accent font-semibold hover:bg-orange-50">
                                Learn More
                                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                            </Button>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};

export default Services;
