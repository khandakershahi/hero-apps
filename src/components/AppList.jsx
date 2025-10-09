import React from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';




const AppList = ({ app }) => {

    const formatDownloads = (num) => {
        if (num >= 1_000_000_000) {
            return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
        }
        if (num >= 1_000_000) {
            return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
        }
        if (num >= 1_000) {
            return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
        }
        return num;
    };

    return (
        <Link to={`/appdetails/${app.id}`}>
            <div className='card bg-white rounded-xl shadow-xl p-2 w-full'>
                <img className='h-[332px] w-auto object-cover' src={app.image} alt="" />
                <p className='py-2 text-left'>{app.title}</p>
                <div className='flex justify-between items-center'>
                    <button className='btn text-success'><FaDownload />{formatDownloads(app.downloads)}</button>
                    <button className='btn text-warning'><FaStar />{app.ratingAvg}</button>
                </div>
            </div></Link>
    );
};

export default AppList;