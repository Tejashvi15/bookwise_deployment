import React from 'react';

const IconInput = ({ icon, ...props }) => (
    <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
            {icon}
        </span>
        <input 
            {...props}
            className="w-full bg-primary border border-gray-700 rounded-md pl-10 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
        />
    </div>
);

export default IconInput;