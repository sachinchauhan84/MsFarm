import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Sun, Scissors, Hammer, BatteryCharging, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import PageHeader from '../components/layout/PageHeader';

const ServiceDetail = ({ id, icon: Icon, title, description, features, reverse, image }) => (
    <div id={id} className={`flex flex-col lg:flex-row items-center gap-12 py-16 ${reverse ? 'lg:flex-row-reverse' : ''} scroll-mt-24`}>
        <div className="w-full lg:w-1/2">
            <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Icon className="text-primary-blue w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                {description}
            </p>
            <ul className="space-y-3 mb-8">
                {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="text-primary-yellow w-5 h-5 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                    </li>
                ))}
            </ul>

        </div>
        <div className="w-full lg:w-1/2">
            <div className="bg-gray-200 rounded-2xl h-80 w-full shadow-lg relative overflow-hidden group">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary-blue/10 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
        </div>
    </div>
);

const Services = () => {
    return (
        <div className="bg-white min-h-screen">
            <Helmet>
                <title>Our Services - MsFarm Services</title>
                <meta name="description" content="Explore our solar plant cleaning, grass cutting, and construction services." />
            </Helmet>

            <PageHeader
                title="Our Services"
                description="Comprehensive solutions for industrial and solar energy sectors."
                breadcrumb="Services"
            />

            <div className="container-custom">
                <ServiceDetail
                    id="solar-cleaning"
                    icon={Sun}
                    title="Solar Module Cleaning"
                    description="Dust accumulation can significantly reduce energy output and system efficiency. We provide advanced robotic and manual module cleaning solutions designed to maximize irradiance absorption and sustain optimal generation performance."
                    image="https://images.unsplash.com/photo-1592833159057-65a2d0856070?auto=format&fit=crop&w=800&q=80"
                    features={[
                        "Automated and manual cleaning solutions",
                        "Water-efficient and eco-friendly cleaning methods",
                        "Performance assessment before and after cleaning",
                        "Scheduled maintenance contracts"
                    ]}
                />

                <div className="border-t border-gray-100"></div>

                <ServiceDetail
                    id="grass-cutting"
                    icon={Scissors}
                    title="Grass Cutting & Vegetation Management"
                    description="Uncontrolled vegetation can lead to shading losses, access issues, and fire hazards. Our large-scale vegetation management services ensure a safe, clean, and fully accessible solar plant environment."
                    image="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80"
                    features={[
                        "Tractor-mounted bush cutters",
                        "Manual trimming for sensitive areas",
                        "Herbicide application (if requested)",
                        "Firebreak creation and maintenance"
                    ]}
                    reverse={true}
                />

                <div className="border-t border-gray-100"></div>

                <ServiceDetail
                    id="construction"
                    icon={Hammer}
                    title="Construction & Civil Works"
                    description="We deliver reliable civil and construction solutions tailored for solar power plants and industrial facilities, ensuring durability, safety, and timely execution across all project phases."
                    image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
                    features={[
                        "Boundary fencing and security gates",
                        "Control room and inverter room construction",
                        "Road and drainage system development",
                        "Pile foundation work"
                    ]}
                />

                <div className="border-t border-gray-100"></div>

                <ServiceDetail
                    id="installation"
                    icon={BatteryCharging}
                    title="Panel Installation & Setup"
                    description="Our expert installation services support both ground-mounted and rooftop solar projects, ensuring precise alignment, structural integrity, and maximum power generation efficiency."
                    image="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
                    features={[
                        "Site survey and shading analysis",
                        "Structure erection and module mounting",
                        "DC/AC cabling and termination",
                        "Testing and commissioning support"
                    ]}
                    reverse={true}
                />
            </div>
        </div>
    );
};

export default Services;
