import { FaDownload, FaStar } from 'react-icons/fa';
import { BiSolidLike } from 'react-icons/bi';
import React, { useState, useEffect } from 'react';
import {
    ComposedChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { useLoaderData, useParams } from 'react-router';
import { updateList, loadAppList } from '../utils/LocalStorage';
import { formatDownloads } from '../utils/Helping';
import { ToastContainer } from 'react-toastify';

const AppDetails = () => {
    const appData = useLoaderData();
    const { id } = useParams();

    const appDetails = appData.find((a) => Number(id) === a.id);

    const { image, title, description, ratingAvg, downloads, companyName, reviews, ratings, size } = appDetails;

    const chartData = [...ratings];

    const [isInstalled, setIsInstalled] = useState(false);


    useEffect(() => {
        const appList = loadAppList();
        const alreadyInstalled = appList.some((a) => a.id === Number(id));
        if (alreadyInstalled) {
            setIsInstalled(true);
        }
    }, [id]);

    const handleInstall = () => {
        updateList(appDetails);
        setIsInstalled(true);
    };

    return (
        <div className="max-w-[1440px] mx-auto flex gap-6 px-3 md:px-0">
            <ToastContainer />
            <div className="flex flex-col w-full">
                <div className="flex flex-col md:flex-row gap-12">
                    <div className="w-auto flex justify-center items-center">
                        <img className="max-w-[300px] object-cover" src={image} alt={title} />
                    </div>
                    <div className="w-auto flex flex-col gap-3">
                        <h2 className="text-2xl font-bold">{title}</h2>
                        <p className="text-primary">
                            <span className="text-gray-400">Developed by </span>
                            <span className="font-semibold">{companyName}</span>
                        </p>
                        <hr className="text-gray-300 pb-4" />
                        <div className="flex gap-5 md:gap-20">
                            <div className="flex flex-col">
                                <span className="text-success text-3xl">
                                    <FaDownload />
                                </span>
                                <p>
                                    <small>Downloads</small>
                                </p>
                                <p className="text-3xl font-bold">{formatDownloads(downloads)}</p>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-warning text-3xl">
                                    <FaStar />
                                </span>
                                <p>
                                    <small>Average Ratings</small>
                                </p>
                                <p className="text-3xl font-bold">{ratingAvg}</p>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-primary text-3xl">
                                    <BiSolidLike />
                                </span>
                                <p>
                                    <small>Total Reviews</small>
                                </p>
                                <p className="text-3xl font-bold">{formatDownloads(reviews)}</p>
                            </div>
                        </div>


                        <div>
                            <button
                                onClick={handleInstall}
                                disabled={isInstalled}
                                className={`btn btn-success !text-white ${isInstalled ? 'cursor-not-allowed' : ''}`}
                            >
                                {isInstalled ? 'Installed' : `Install Now (${size}MB)`}
                            </button>

                        </div>
                    </div>
                </div>

                <hr className="text-gray-300 my-4" />

                <div>
                    <h3 className="text-2xl font-semibold mb-3">Ratings</h3>
                    <div className="w-full h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart
                                layout="vertical"
                                data={chartData}
                                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                            >
                                <CartesianGrid stroke="#f5f5f5" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" scale="band" />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="count" barSize={20} fill="oklch(80% 0.19 84)" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <hr className="text-gray-300 my-4" />

                <div>
                    <h4 className="text-2xl font-semibold mb-3">Description</h4>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;
