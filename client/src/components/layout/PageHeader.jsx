import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const PageHeader = ({ title, description, breadcrumb }) => {
    return (
        <div className="relative bg-primary-blue overflow-hidden shadow-sm">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-blue to-blue-900 opacity-90"></div>

            <div className="relative container-custom py-6 md:py-8 text-center">
                {/* <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                    {title}
                </h1> */}

                {description && (
                    <p className="text-base text-blue-100 max-w-2xl mx-auto leading-normal">
                        {description}
                    </p>
                )}
            </div>
            {/* Bottom Border Accent */}
            <div className="h-1 bg-primary-yellow w-full"></div>
        </div>
    );
};

export default PageHeader;
