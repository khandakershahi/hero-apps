import React, { useState } from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import { loadAppList, removeFromAppList } from '../utils/LocalStorage';
import { formatDownloads } from '../utils/Helping';
import { ToastContainer } from 'react-toastify';

const Installation = () => {
    const [storedAppList, setStoredAppList] = useState(() => loadAppList());
    const [sortOrder, setSortOrder] = useState('none');

    const parseDownloads = (val) => {
        if (typeof val === 'number') return val;
        if (typeof val !== 'string') return 0;
        const cleanVal = val.replace(/[^\d.BMK]/g, '');

        if (cleanVal.endsWith('B')) return parseFloat(cleanVal) * 1_000_000_000;
        if (cleanVal.endsWith('M')) return parseFloat(cleanVal) * 1_000_000;
        if (cleanVal.endsWith('K')) return parseFloat(cleanVal) * 1_000;
        return parseFloat(cleanVal) || 0;
    };

    const sortedItem = (() => {
        const list = storedAppList || [];

        if (sortOrder === 'downloads-asc') {
            return [...list].sort((a, b) => parseDownloads(a.downloads) - parseDownloads(b.downloads));
        } else if (sortOrder === 'downloads-desc') {  // Fixed: matches option value
            return [...list].sort((a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads));
        } else {
            return list;
        }
    })();

    const handleRemove = id => {
        removeFromAppList(id);
        setStoredAppList(prev => prev.filter(a => a.id !== id));
    };

    return (
        <div className='px-6 py-5 max-w-[1440px] mx-auto flex flex-col justify-center items-center'>
            <ToastContainer />
            <h2 className='text-5xl font-bold'>Your Installed Apps</h2>
            <p className='text-gray-400 mt-4 text-center'>Explore All Trending Apps on the Market developed by us</p>
            <div className='flex flex-col md:flex-row w-full md:justify-between items-start md:items-center mt-4 gap-4 md:gap-0'>
                <p className='text-xl font-bold'>{sortedItem.length} Apps Found</p>
                <select
                    className="select appearance-none"
                    value={sortOrder}
                    onChange={e => setSortOrder(e.target.value)}
                >
                    <option value="none">Sort by</option>
                    <option value="downloads-asc">Sort by Low --&gt; High</option>
                    <option value="downloads-desc">Sort by High --&gt; Low</option> {/* Fixed: "desc" not "dsc" */}
                </select>
            </div>
            <div className='flex flex-col mt-8 gap-4 justify-center items-center w-full'>
                {!sortedItem.length ? (
                    <div className='max-w-[1440px] mx-auto text-center h-[30dvh]'>
                        <p className='text-2xl'>No App Available</p>
                    </div>
                ) : (
                    sortedItem.map((app) => (  // Removed index param, use app.id as key
                        <div key={app.id} className='card bg-white rounded-xl shadow-xl p-2 w-full flex flex-row justify-between items-center'>
                            <div className='flex gap-3'>
                                <img className='size-24 object-cover' src={app.image} alt={app.title} />
                                <div className='flex flex-col justify-evenly'>
                                    <p className='py-2 text-left'>{app.title}</p>
                                    <div className='flex justify-start items-center gap-5'>
                                        <button className='flex items-center gap-2 text-success'>
                                            <FaDownload />{formatDownloads(app.downloads)}
                                        </button>
                                        <button className='flex items-center gap-2 text-warning'>
                                            <FaStar />{app.ratingAvg}
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <button
                                    onClick={() => handleRemove(app.id)}
                                    className='btn btn-second !text-white'
                                >
                                    Uninstall
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Installation;