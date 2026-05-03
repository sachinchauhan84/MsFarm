import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/layout/PageHeader';
import { Users, Target, Zap, Award, CheckCircle, Quote } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Helmet>
                <title>About Us - MsFarm Services</title>
                <meta name="description" content="Learn about MsFarm's mission to provide top-tier solar and industrial maintenance services." />
            </Helmet>

            <PageHeader
                title="About Us"
                description="Building trust through quality and safety since 2018."
                breadcrumb="About"
            />

            {/* Founder's Message Section */}
            <div className="bg-white py-16 md:py-24">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Founder Image */}
                        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
                            <div className="relative w-64 h-64 md:w-80 md:h-80">
                                <div className="absolute inset-0 border-2 border-primary-yellow rounded-full transform translate-x-4 translate-y-4"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
                                    alt="Mr. Ajmer Singh Chauhan"
                                    className="w-full h-full object-cover rounded-full shadow-xl relative z-10"
                                />
                            </div>
                        </div>

                        {/* Founder Content */}
                        <div className="w-full lg:w-2/3 text-center lg:text-left">
                            <div className="inline-flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full mb-6">
                                <Award className="w-5 h-5 text-primary-yellow" />
                                <span className="text-primary-blue font-semibold text-sm tracking-wide uppercase">Leadership</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Founder's Message</h2>
                            <div className="relative">
                                <Quote className="w-10 h-10 text-gray-200 absolute -top-4 -left-4 lg:-left-8" />
                                <p className="text-gray-600 text-lg md:text-xl leading-relaxed italic relative z-10 mb-6">
                                    “Our mission is to strengthen India’s renewable energy infrastructure through reliable, safety-driven maintenance and disciplined execution. We are committed to delivering measurable performance, operational excellence, and long-term value to every client we serve.”
                                </p>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">Mr. Ajmer Singh Chauhan</h3>
                                <p className="text-gray-500 font-medium mt-1">Founder & Managing Director</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Company Overview Section */}
            <div className="container-custom py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6 relative inline-block">
                            Who We Are
                            <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-primary-yellow rounded-full"></span>
                        </h2>
                        <div className="prose prose-lg text-gray-600">
                            <p className="mb-4">
                                Established in 2018, <strong>MS Ajmer Singh Chauhan Contractor</strong> is a professionally managed company based in Orai, Uttar Pradesh, specializing in delivering top-tier solar power plant support services and comprehensive industrial maintenance solutions.
                            </p>
                            <p className="mb-6">
                                With years of hands-on experience and a strong commitment to excellence, we have successfully delivered reliable and efficient services to leading organizations such as <strong>Adani Group</strong> and <strong>SolarWorld Ltd</strong>. Our reputation is built on quality workmanship, timely project completion, and competitive pricing.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-6">
                            <div className="flex items-start space-x-3">
                                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Safety First</h4>
                                    <p className="text-sm text-gray-500">Zero-accident safety protocols.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900">ISO Standards</h4>
                                    <p className="text-sm text-gray-500">Adhering to global quality norms.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Expert Team</h4>
                                    <p className="text-sm text-gray-500">Skilled engineers & workforce.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900">Pan-India</h4>
                                    <p className="text-sm text-gray-500">Serving clients nationwide.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-gray-200 rounded-2xl h-[500px] w-full shadow-2xl overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                                alt="MsFarm Team"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 text-white">
                                <p className="font-bold text-lg">Our Dedicated Team</p>
                                <p className="text-sm opacity-90">Working together to power the future.</p>
                            </div>
                        </div>
                        {/* Stats Box */}
                        <div className="absolute -bottom-6 -right-6 lg:-left-6 lg:right-auto bg-primary-blue text-white p-6 rounded-xl shadow-xl max-w-xs">
                            <div className="text-center">
                                <span className="block text-4xl font-bold text-primary-yellow mb-1">5+</span>
                                <span className="text-sm font-medium opacity-90">Years of Experience</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="bg-gray-50 py-16 md:py-24 border-t border-gray-200">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Meet Our Team</h2>
                        <p className="text-gray-500 mt-2">The experts behind our success.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                name: "Mr. Ajmer Singh",
                                role: "Founder & MD",
                                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
                                bio: "Visionary leader with 10+ years in renewable energy."
                            },
                            {
                                name: "Rajesh Kumar",
                                role: "Project Manager",
                                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
                                bio: "Expert in large-scale solar plant operations."
                            },
                            {
                                name: "Amit Verma",
                                role: "Safety Officer",
                                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
                                bio: "Ensuring zero-accident workplaces across all sites."
                            },
                            {
                                name: "Suresh Patel",
                                role: "Technical Lead",
                                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
                                bio: "Specialist in inverter maintenance and troubleshooting."
                            }
                        ].map((member, index) => (
                            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-primary-blue/0 group-hover:bg-primary-blue/20 transition-colors duration-300"></div>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                                    <p className="text-primary-blue font-medium text-sm mb-3 uppercase tracking-wide">{member.role}</p>
                                    <p className="text-gray-500 text-sm">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mission Vision Values */}
            <div className="bg-white py-16 md:py-24">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Our Core Principles</h2>
                        <p className="text-gray-500 mt-2">Guiding our operations and client relationships.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                <Target className="text-primary-blue w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To deliver efficient, sustainable, and safety-focused maintenance services that maximize asset value and operational continuity for our clients.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                <Zap className="text-primary-blue w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To be the leading industrial service provider in the renewable energy sector, known globally for innovation, reliability, and excellence.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center group">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                <Users className="text-primary-blue w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Safety First, Integrity, Customer Satisfaction, and Continuous Improvement are the pillars that drive everything we do.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default About;
