import React from 'react';
import { Sun, Scissors, Hammer, BatteryCharging } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description, link }) => (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Icon className="text-primary-blue w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-6">{description}</p>
        <Link to={link || "/services"} className="text-primary-blue font-semibold hover:text-primary-yellow transition-colors inline-flex items-center">
            Learn More &rarr;
        </Link>
    </div>
);

const ServicesOverview = () => {
    const services = [
        {
            icon: Sun,
            title: "Solar Module Cleaning",
            description: "Automated/Manual cleaning to remove dust and debris, boosting efficiency by up to 20%.",
            link: "/services"
        },
        {
            icon: Scissors,
            title: "Grass Cutting",
            description: "Vegetation management for large solar farms to prevent shading and fire hazards.",
            link: "/services"
        },
        {
            icon: Hammer,
            title: "Construction Work",
            description: "Civil works, fencing, and infrastructure support for industrial and solar sites.",
            link: "/services"
        },
        {
            icon: BatteryCharging,
            title: "Panel Installation",
            description: "Expert installation and setup of solar panels for commercial and residential projects.",
            link: "/services"
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-blue">Our Services</h2>
                    <p className="text-gray-600 text-lg">Comprehensive solutions tailored for solar power plants and industrial facilities.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesOverview;
