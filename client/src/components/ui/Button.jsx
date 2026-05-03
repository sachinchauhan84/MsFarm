import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    to,
    onClick,
    type = 'button',
    disabled = false
}) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg";

    const variants = {
        primary: "bg-primary-yellow text-primary-blue hover:bg-yellow-400 focus:ring-primary-yellow",
        secondary: "bg-primary-blue text-white hover:bg-blue-800 focus:ring-primary-blue",
        outline: "border-2 border-primary-blue text-primary-blue hover:bg-blue-50 focus:ring-primary-blue",
        ghost: "text-primary-blue hover:bg-blue-50 focus:ring-primary-blue"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-6 py-3 text-lg"
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

    if (to) {
        return (
            <Link to={to} className={classes} onClick={onClick}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
};

export default Button;
