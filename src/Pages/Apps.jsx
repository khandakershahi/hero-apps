import React from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import demoImg from '../assets/demo-app (1).webp';


const Apps = () => {
    return (

        <div className='px-6 py-15 max-w-[1440px] mx-auto flex flex-col justify-center items-center  '>
            <h2 className='text-5xl font-bold'>Our All Applications</h2>
            <p className='text-gray-400 mt-4 text-center'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex flex-col md:flex-row w-full md:justify-between items-start md:items-center mt-4  gap-4 md:gap-0'>
                <p className='text-xl font-bold'>(132) Apps Found</p>
                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search" />
                </label>

            </div>
            <div className='grid grid-col-1 md:grid-cols-4 mt-8 gap-4 justify-center items-center w-full'>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                    <img src={demoImg} alt="" />
                    <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                    <div className='flex justify-between items-center'>
                        <button className='btn text-success'><FaDownload />9M</button>
                        <button className='btn text-warning'><FaStar />5</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                    <img src={demoImg} alt="" />
                    <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                    <div className='flex justify-between items-center'>
                        <button className='btn text-success'><FaDownload />9M</button>
                        <button className='btn text-warning'><FaStar />5</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                    <img src={demoImg} alt="" />
                    <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                    <div className='flex justify-between items-center'>
                        <button className='btn text-success'><FaDownload />9M</button>
                        <button className='btn text-warning'><FaStar />5</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                    <img src={demoImg} alt="" />
                    <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                    <div className='flex justify-between items-center'>
                        <button className='btn text-success'><FaDownload />9M</button>
                        <button className='btn text-warning'><FaStar />5</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                    <img src={demoImg} alt="" />
                    <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                    <div className='flex justify-between items-center'>
                        <button className='btn text-success'><FaDownload />9M</button>
                        <button className='btn text-warning'><FaStar />5</button>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Apps;