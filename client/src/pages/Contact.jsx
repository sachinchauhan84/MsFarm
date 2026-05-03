import React from 'react';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/layout/PageHeader';
import ContactForm from '../components/sections/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Helmet>
                <title>Contact Us - MsFarm Services</title>
                <meta name="description" content="Get in touch with MsFarm for solar plant maintenance, cleaning, and construction services." />
            </Helmet>

            <PageHeader
                title="Contact Us"
                description="We are here to help you optimize your industrial and solar operations."
                breadcrumb="Contact"
            />

            <div className="container-custom py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info & Map */}
                    <div>
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start space-x-4">
                                    <div className="bg-blue-50 p-3 rounded-full">
                                        <MapPin className="text-primary-blue w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Head Office</h4>
                                        <p className="text-gray-600">Solar Plant Village-Tikawali ,Tehsil-kalpi ,Dist-Jalaun <br /> Utter Pradesh, India - 285123</p>
                                    </div>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <div className="bg-blue-50 p-3 rounded-full">
                                        <Phone className="text-primary-blue w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Phone</h4>
                                        <p className="text-gray-600">+91 9555910832</p>
                                    </div>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <div className="bg-blue-50 p-3 rounded-full">
                                        <Mail className="text-primary-blue w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Email</h4>
                                        <p className="text-gray-600">sachin955chauhan@gmail.com</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Google Map Placeholder */}
                        <div className="bg-gray-200 rounded-xl overflow-hidden h-80 w-full shadow-sm border border-gray-300 relative">
                            <iframe
                                src="https://maps.google.com/maps?q=Tikawali%2C+Kalpi%2C+Jalaun%2C+Uttar+Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <ContactForm />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
