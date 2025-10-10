// src/components/Loading.jsx
import React from 'react';
import spinner from '../assets/logo.png';

const Loading = () => {
    return (
        <div className="flex justify-center items-center h-[70dvh] w-full">
            <img
                className="animate-spin w-16 h-16"
                src={spinner}
                alt="Loading spinner"
            />
        </div>
    );
};

export default Loading;