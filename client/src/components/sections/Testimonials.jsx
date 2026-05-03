import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Rajesh Kumar",
            role: "Plant Manager, SolarOne",
            quote: "MsFarm's cleaning services improved our plant efficiency by 15%. Highly professional team!",
            image: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            name: "Emily Chen",
            role: "Operations Head, GreenEnergy",
            quote: "Reliable and punctual. Their grass cutting service kept our site safe and compliant.",
            image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            name: "Amit Patel",
            role: "Director, Patel Industries",
            quote: "Excellent construction support during our expansion phase. Would strictly recommend.",
            image: "https://randomuser.me/api/portraits/men/86.jpg"
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container-custom">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-primary-blue">Trusted by Industry Leaders</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                            <img
                                src={t.image}
                                alt={t.name}
                                className="w-16 h-16 rounded-full mb-6 border-2 border-primary-yellow p-1"
                            />
                            <p className="text-gray-600 italic mb-6">"{t.quote}"</p>
                            <div>
                                <h4 className="font-bold text-gray-900">{t.name}</h4>
                                <span className="text-sm text-gray-500">{t.role}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Client Logos Placeholder */}
                {/* <div className="mt-16 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
           Use simple text or placeholder images for client logos 
          <span className="text-2xl font-bold text-gray-400">SOLAR TECH</span>
          <span className="text-2xl font-bold text-gray-400">SUN POWER</span>
          <span className="text-2xl font-bold text-gray-400">ECO WORLD</span>
          <span className="text-2xl font-bold text-gray-400">GREEN GRID</span>
        </div> */}
            </div>
        </section>
    );
};

export default Testimonials;
