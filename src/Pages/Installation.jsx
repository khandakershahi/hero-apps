import React from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';

import demoImg from '../assets/demo-app (1).webp';

const Installation = () => {
    return (
        <div className='px-6 py-15 max-w-[1440px] mx-auto flex flex-col justify-center items-center  '>
            <h2 className='text-5xl font-bold'>Your Installed Apps</h2>
            <p className='text-gray-400 mt-4 text-center'>Explore All Trending Apps on the Market developed by us</p>
            <div className='flex flex-col md:flex-row w-full md:justify-between items-start md:items-center mt-4  gap-4 md:gap-0'>
                <p className='text-xl font-bold'>1 Apps Found</p>
                <select class="select appearance-none">
                    <option disabled selected>Sort by</option>
                    <option>Sort by size</option>
                    <option>Sort by download</option>

                </select>

            </div>
            <div className='flex flex-col mt-8 gap-4 justify-center items-center w-full'>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                    <div className='flex gap-3'>
                        <img className='h-25 ' src={demoImg} alt="" />
                        <div className='flex flex-col justify-evenly'>
                            <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                            <div className='flex justify-start items-center'>
                                <button className='btn btn-ghost text-success'><FaDownload />9M</button>
                                <button className='btn btn-ghost text-warning'><FaStar />5</button>
                            </div>
                        </div>

                    </div>
                    <div>
                        <button className='btn btn-second !text-white'>Uninstall</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                    <div className='flex gap-3'>
                        <img className='h-25 ' src={demoImg} alt="" />
                        <div className='flex flex-col justify-evenly'>
                            <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                            <div className='flex justify-start items-center'>
                                <button className='btn btn-ghost text-success'><FaDownload />9M</button>
                                <button className='btn btn-ghost text-warning'><FaStar />5</button>
                            </div>
                        </div>

                    </div>
                    <div>
                        <button className='btn btn-second !text-white'>Uninstall</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                    <div className='flex gap-3'>
                        <img className='h-25 ' src={demoImg} alt="" />
                        <div className='flex flex-col justify-evenly'>
                            <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                            <div className='flex justify-start items-center'>
                                <button className='btn btn-ghost text-success'><FaDownload />9M</button>
                                <button className='btn btn-ghost text-warning'><FaStar />5</button>
                            </div>
                        </div>

                    </div>
                    <div>
                        <button className='btn btn-second !text-white'>Uninstall</button>
                    </div>
                </div>
                <div className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                    <div className='flex gap-3'>
                        <img className='h-25 ' src={demoImg} alt="" />
                        <div className='flex flex-col justify-evenly'>
                            <p className='py-2 text-left'>Forest: Focus for Productivity</p>
                            <div className='flex justify-start items-center'>
                                <button className='btn btn-ghost text-success'><FaDownload />9M</button>
                                <button className='btn btn-ghost text-warning'><FaStar />5</button>
                            </div>
                        </div>

                    </div>
                    <div>
                        <button className='btn btn-second !text-white'>Uninstall</button>
                    </div>
                </div>


            </div>

        </div>
    );
};

export default Installation;