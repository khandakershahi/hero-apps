import React, { useState } from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';

import demoImg from '../assets/demo-app (1).webp';
import { useLoaderData } from 'react-router';
import { loadAppList, removeFromAppList } from '../utils/LocalStorage';
import { formatDownloads } from '../utils/Helping';

const Installation = () => {

    const data = useLoaderData();
    console.log(data);

    const [storedAppList, setStoredAppList] = useState(() => loadAppList());


    const [sortOrder, setSortOrder] = useState('none')

    if (!storedAppList.length) return (
        <div className='max-w-[1440px] mx-auto text-center h-[60dvh]'>
            <p className='text-2xl'>No Data Available</p>
        </div>
    )

    // const sortedItem = (() => {
    //     if (sortOrder === 'price-asc') {
    //         return [...wishlist].sort((a, b) => a.price - b.price)
    //     } else if (sortOrder === 'price-desc') {
    //         return [...wishlist].sort((a, b) => b.price - a.price)
    //     } else {
    //         return wishlist
    //     }
    // })()

    const handleRemove = id => {
        // remove from localstorage
        removeFromAppList(id)
        // for ui instant update
        setStoredAppList(prev => prev.filter(a => a.id !== id))
    }



    return (
        <div className='px-6 py-15 max-w-[1440px] mx-auto flex flex-col justify-center items-center  '>
            <h2 className='text-5xl font-bold'>Your Installed Apps</h2>
            <p className='text-gray-400 mt-4 text-center'>Explore All Trending Apps on the Market developed by us</p>
            <div className='flex flex-col md:flex-row w-full md:justify-between items-start md:items-center mt-4  gap-4 md:gap-0'>
                <p className='text-xl font-bold'>1 Apps Found</p>
                <select className="select appearance-none">
                    <option disabled selected>Sort by</option>
                    <option>Sort by size</option>
                    <option>Sort by download</option>

                </select>

            </div>
            <div className='flex flex-col mt-8 gap-4 justify-center items-center w-full'>

                {
                    storedAppList.map((app) => {
                        return (
                            <div className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                                <div className='flex gap-3'>
                                    <img className='size-24 object-cover ' src={app.image} alt="" />
                                    <div className='flex flex-col justify-evenly'>
                                        <p className='py-2 text-left'>{app.title}</p>
                                        <div className='flex justify-start items-center gap-5'>
                                            <button className=' flex items-center gap-2 text-success'><FaDownload />{formatDownloads(app.downloads)}</button>
                                            <button className='flex  items-center  gap-2 text-warning'><FaStar />{app.ratingAvg}</button>
                                        </div>
                                    </div>

                                </div>
                                <div>
                                    <button onClick={() => handleRemove(app.id)} className='btn btn-second !text-white'>Uninstall</button>
                                </div>
                            </div>
                        )
                    })
                }



            </div>

        </div>
    );
};

export default Installation;