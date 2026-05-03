import React from 'react';
import { ShieldCheck, Clock, Users, Award } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-primary-yellow/10 rounded-lg flex items-center justify-center">
                <Icon className="text-primary-blue w-6 h-6" />
            </div>
        </div>
        <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
    </div>
);

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-blue">Why Choose MsFarm?</h2>
                        <p className="text-gray-600 text-lg mb-8">
                            We combine years of expertise with cutting-edge technology to deliver reliable, safe, and efficient services for your solar assets.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FeatureItem
                                icon={ShieldCheck}
                                title="Safety First"
                                description="Strict adherence to safety protocols ensuring zero incidents on site."
                            />
                            <FeatureItem
                                icon={Clock}
                                title="Timely Execution"
                                description="Prompt service delivery to minimize downtime and maximize generation."
                            />
                            <FeatureItem
                                icon={Users}
                                title="Expert Team"
                                description="Highly trained professionals tailored for industrial and solar maintenance."
                            />
                            <FeatureItem
                                icon={Award}
                                title="Certified Quality"
                                description="ISO certified processes guaranteeing top-notch service quality."
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1548613053-220e85a0c984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Worker inspecting solar panel"
                            className="rounded-2xl shadow-2xl z-10 relative"
                        />
                        {/* Decorative background element */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary-yellow/20 rounded-2xl -z-0"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
