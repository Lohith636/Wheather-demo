import React from 'react';

const GlassContainer = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`glass-card p-6 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassContainer;
