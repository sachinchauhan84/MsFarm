import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    const toggleDropdown = (name) => {
        if (activeDropdown === name) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(name);
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        {
            name: 'Services',
            path: '/services',
            dropdown: [
                { name: 'Solar Module Cleaning', path: '/services#solar-cleaning' },
                { name: 'Grass Cutting', path: '/services#grass-cutting' },
                { name: 'Civil Works', path: '/services#construction' },
                { name: 'Panel Installation', path: '/services#installation' },
            ]
        },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => {
        if (path === '/services' && location.pathname === '/services') return "text-primary-yellow";
        return location.pathname === path ? "text-primary-yellow" : "text-white hover:text-primary-yellow";
    };

    const handleScrollToSection = (path) => {
        setIsOpen(false);
        setActiveDropdown(null);

        if (path.includes('#')) {
            const [route, hash] = path.split('#');
            if (location.pathname === route) {
                const element = document.getElementById(hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    };

    return (
        <nav className="bg-primary-blue shadow-lg sticky top-0 z-50 transition-all duration-300">
            <div className="container-custom">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <span className="text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-105">
                            Ms<span className="text-primary-yellow">Farm</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                {link.dropdown ? (
                                    <div className="flex items-center cursor-pointer text-white hover:text-primary-yellow transition-colors font-medium py-2">
                                        <Link to={link.path} className={`mr-1 ${isActive(link.path)}`}>
                                            {link.name}
                                        </Link>
                                        <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />

                                        {/* Dropdown Menu */}
                                        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border-t-4 border-primary-yellow overflow-hidden">
                                            <div className="py-2">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        to={item.path}
                                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary-blue transition-colors border-b border-gray-100 last:border-0 flex items-center justify-between group/item"
                                                        onClick={() => handleScrollToSection(item.path)}
                                                    >
                                                        {item.name}
                                                        <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity text-primary-yellow" />
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={`text-sm font-medium transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-primary-yellow after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full ${isActive(link.path)}`}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}

                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-white focus:outline-none p-2 hover:bg-white/10 rounded-full transition-colors">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden bg-blue-900 border-t border-blue-800 animate-fadeIn">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                {link.dropdown ? (
                                    <>
                                        <div
                                            className="flex items-center justify-between px-3 py-3 rounded-md text-base font-medium text-white hover:bg-blue-800 cursor-pointer"
                                            onClick={() => toggleDropdown(link.name)}
                                        >
                                            <span className={isActive(link.path)}>{link.name}</span>
                                            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                                        </div>
                                        {activeDropdown === link.name && (
                                            <div className="pl-4 space-y-1 bg-blue-800/50 rounded-lg mb-2">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        to={item.path}
                                                        className="block px-3 py-2.5 text-sm text-blue-100 hover:text-white hover:bg-blue-700/50 rounded-md transition-colors flex items-center"
                                                        onClick={() => handleScrollToSection(item.path)}
                                                    >
                                                        <ChevronRight className="w-3 h-3 mr-2 text-primary-yellow" />
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={`block px-3 py-3 rounded-md text-base font-medium hover:bg-blue-800 transition-colors ${isActive(link.path)}`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <div className="pt-4">

                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
