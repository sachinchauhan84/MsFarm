import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Calendar, ArrowRight, Filter } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';

const ProjectCard = ({ project }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
        {/* Image Section */}
        <div className="h-64 overflow-hidden relative">
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
            <div className="absolute top-4 left-4">
                <span className="bg-primary-yellow text-primary-blue text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {project.category}
                </span>
            </div>
        </div>

        {/* Content Section */}
        <div className="p-8 flex flex-col flex-grow">
            <div className="flex items-center text-gray-400 text-sm mb-3 space-x-4">
                <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-primary-yellow" />
                    {project.location}
                </div>
                {project.date && (
                    <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1 text-primary-yellow" />
                        {project.date}
                    </div>
                )}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-blue transition-colors">
                {project.title}
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                {project.description}
            </p>

        </div>
    </div>
);

const Projects = () => {
    const [filter, setFilter] = useState('All');

    const projects = [
        {
            title: "50MW Solar Park Module Cleaning",
            location: "Jodhpur, Rajasthan",
            date: "Oct 2023",
            category: "Module Cleaning",
            description: "Executed a comprehensive robotic and manual cleaning operation for a 50MW solar park. Our team successfully removed stubborn dust and bird droppings, resulting in a verified 15% increase in plant generation efficiency within just one week.",
            image: "https://images.unsplash.com/photo-1592833159057-65a2d0856070?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Large-Scale Vegetation Management",
            location: "Bikaner, Rajasthan",
            date: "Sept 2023",
            category: "Maintenance",
            description: "Undertook a massive grass cutting and clearing project across 100 acres of solar field terrain. Utilizing tractor-mounted bush cutters, we eliminated shading risks and fire hazards, ensuring full accessibility for maintenance teams.",
            image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Control Room & Inverter Room Construction",
            location: "Gujarat Solar Park",
            date: "Aug 2023",
            category: "Civil Works",
            description: "Delivered turnkey construction of state-of-the-art control rooms and inverter stations. The project involved excavation, reinforced concrete foundation work, and high-quality finishing, meeting strict industrial safety standards.",
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Industrial Rooftop Solar Installation",
            location: "Jaipur, Rajasthan",
            date: "July 2023",
            category: "Installation",
            description: "Successfully installed a 500kW rooftop solar system for a major manufacturing unit. Scope included structural analysis, mounting structure installation, module alignment, and DC cabling, delivering the project 3 days ahead of schedule.",
            image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "High-Security Perimeter Fencing",
            location: "Rewa, Madhya Pradesh",
            date: "June 2023",
            category: "Civil Works",
            description: "Installed 5 kilometers of chain-link fencing with barbed wire overhangs to secure a newly commissioned solar plant. This project enhanced site security significantly, preventing unauthorized access and animal intrusion.",
            image: "https://images.unsplash.com/photo-1599834164166-7e3f81e81f21?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Annual Maintenance Contract (AMC)",
            location: "Karnataka",
            date: "Ongoing",
            category: "AMC",
            description: "Providing 24/7 comprehensive operation and maintenance support. Our scope includes daily monitoring, preventive maintenance of inverters, and regular cleaning cycles, ensuring the plant operates at >99% availability.",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
        }
    ];

    const categories = ['All', 'Module Cleaning', 'Maintenance', 'Civil Works', 'Installation', 'AMC'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <div className="bg-gray-50 min-h-screen">
            <Helmet>
                <title>Our Projects - MsFarm Services</title>
                <meta name="description" content="Explore our detailed portfolio of solar maintenance, construction, and installation projects." />
            </Helmet>

            <PageHeader
                title="Our Projects"
                description="A showcase of our technical expertise and commitment to quality."
                breadcrumb="Projects"
            />

            <div className="container-custom py-16">
                {/* Filter Section */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${filter === cat
                                ? 'bg-primary-blue text-white shadow-md transform scale-105'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No projects found in this category.</p>
                        <button
                            onClick={() => setFilter('All')}
                            className="text-primary-blue font-semibold mt-4 hover:underline"
                        >
                            View all projects
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;
