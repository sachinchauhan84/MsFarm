import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

                    {/* Company Info */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-2xl font-bold mb-4 block">
                            Ms<span className="text-primary-yellow">Farm</span>
                        </Link>
                        <p className="text-gray-400 mb-6 text-sm">
                            Providing top-tier industrial and solar plant services. From cleaning to construction, we ensure efficiency and reliability.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-primary-yellow transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-semibold mb-4 text-primary-yellow">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-300 hover:text-white text-sm transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-300 hover:text-white text-sm transition-colors">About Us</Link></li>
                            <li><Link to="/projects" className="text-gray-300 hover:text-white text-sm transition-colors">Our Projects</Link></li>
                            <li><Link to="/contact" className="text-gray-300 hover:text-white text-sm transition-colors">Contact</Link></li>

                        </ul>
                    </div>

                    {/* Services */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-semibold mb-4 text-primary-yellow">Our Services</h3>
                        <ul className="space-y-2">
                            <li><Link to="/services" className="text-gray-300 hover:text-white text-sm transition-colors">Solar Module Cleaning</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-white text-sm transition-colors">Grass Cutting</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-white text-sm transition-colors">Construction Work</Link></li>
                            <li><Link to="/services" className="text-gray-300 hover:text-white text-sm transition-colors">Panel Installation</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-semibold mb-4 text-primary-yellow">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-300 text-sm">
                                <MapPin size={18} className="mt-0.5 text-primary-yellow flex-shrink-0" />
                                <span>Solar Plant Village-Tikawali ,Tehsil-kalpi ,Dist-Jalaun <br /> Utter Pradesh, India - 285123</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-300 text-sm">
                                <Phone size={18} className="text-primary-yellow flex-shrink-0" />
                                <span>+91 9555910832</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-300 text-sm">
                                <Mail size={18} className="text-primary-yellow flex-shrink-0" />
                                <span>sachin955chauhan@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} MsFarm Services. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
