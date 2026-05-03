import React from 'react';
import Button from '../ui/Button';

const Hero = () => {
    return (
        <section className="relative bg-gray-900 text-white py-32 lg:py-48 overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="Solar Plant"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
            </div>

            <div className="container-custom relative z-10">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
                        Maintain Peak Performance for Your <span className="text-primary-yellow">Solar Assets</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
                        Professional solar plant cleaning, grass cutting, and industrial maintenance services. We ensure your energy production stays at maximum efficiency.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">

                        <Button to="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-blue">
                            Contact Us
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
