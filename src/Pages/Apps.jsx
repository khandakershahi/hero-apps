// src/pages/Apps.jsx
import React, { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router';
import AppList from '../components/AppList';
import Loading from '../components/Loading';

const Apps = () => {
    const data = useLoaderData();
    const [searchData, setSearchData] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const term = searchData.trim().toLowerCase();
    const searchApps = term ? data.filter(app => app.title.toLowerCase().includes(term)) : data;

    // Debounce logic for search
    useEffect(() => {
        setIsSearching(true);
        const timer = setTimeout(() => {
            setIsSearching(false);
        }, 500); // 500ms debounce delay

        return () => clearTimeout(timer); // Clear timer on new input
    }, [searchData]);

    return (
        <div className="px-6 py-5 max-w-[1440px] mx-auto flex flex-col justify-center items-center">
            <h2 className="text-5xl font-bold">Our All Applications</h2>
            <p className="text-gray-400 mt-4 text-center">Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className="flex flex-col md:flex-row w-full md:justify-between items-start md:items-center mt-4 gap-4 md:gap-0">
                <p className="text-xl font-bold">({searchApps.length}) Apps Found</p>
                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input
                        onChange={(e) => setSearchData(e.target.value)}
                        value={searchData}
                        type="search"
                        placeholder="Search"
                    />
                </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 mt-8 gap-4 justify-center items-center w-full">
                {isSearching ? (
                    <Loading /> // Show loader in grid during search
                ) : !searchApps.length ? (
                    <div className="max-w-[1440px] mx-auto text-center h-[30dvh] flex justify-center w-full col-span-4">
                        <p className="text-2xl text-center">No App Available</p>
                    </div>
                ) : (
                    searchApps.map((app) => (
                        <AppList app={app} key={app.id} />
                    ))
                )}
            </div>
        </div>
    );
};

export default Apps;