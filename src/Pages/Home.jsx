import React from 'react';
import { Link, useLoaderData } from 'react-router';
import googleImg from '../assets/google-playstore.png';
import appleImg from '../assets/apple-app-store.png';
import bannerImg from '../assets/app-banner.png';
import Features from '../components/Features';
import { FaDownload, FaStar } from 'react-icons/fa';
import demoImg from '../assets/demo-app (1).webp';

const Home = () => {
    const data = useLoaderData();
    console.log(data);

    return (
        <div className=' flex flex-col justify-center text-center'>
            <div className='flex flex-col w-full md:max-w-[1440px] mx-auto px-4 md:px-0'>
                <h1 className='text-6xl md:text-8xl font-bold text-center '>We Build
                    <span className='flex flex-col md:flex-row gap-0 md:gap-6 justify-center'>
                        <span className='text-primary'>Productive </span> Apps
                    </span>
                </h1>
                <p className='w-full md:w-3xl mx-auto mt-4'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
                    Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='flex flex-col md:flex-row gap-5 justify-center mt-6 px-4'>
                    <button className="btn h-[56px] py-5 px-5 flex items-center gap-2 text-xl font-semibold">
                        <img className="w-8 h-auto" src={googleImg} alt="" />
                        Google Play
                    </button>

                    <button className="btn h-[56px] py-5 px-5 flex items-center gap-2 text-xl font-semibold">
                        <img className="w-8 h-auto" src={appleImg} alt="" />
                        App Store
                    </button>

                </div>
                {/* banner  */}
                <div className='flex justify-center items-center mt-8 px-4 md:px-0'>
                    <img src={bannerImg} alt="" />
                </div>
            </div>

            {/* featuer  */}
            <div className='btn-first p-10 md:p-20 w-full'>
                <div className='max-w-[1440px] mx-auto !text-white'>
                    <h2 className='text-5xl mb-16'>Trusted by Millions, Built for You</h2>
                    <div className='max-w-[900px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5'>
                        <div>
                            <p>Total Download</p>
                            <h3 className='font-extrabold text-6xl'>29.6M</h3>
                            <p>21% more than last month</p>
                        </div>
                        <div>
                            <p>Total Reviews</p>
                            <h3 className='font-extrabold text-6xl'>906K</h3>
                            <p>46% more than last month</p>
                        </div>
                        <div>
                            <p>Active Apps</p>
                            <h3 className='font-extrabold text-6xl'>132+</h3>
                            <p>31 more will Launch</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* trending app  */}
            <div className=' py-15 max-w-[1440px] mx-auto flex flex-col justify-center items-center w-full'>
                <h2 className='text-5xl font-bold'>Trending Apps</h2>
                <p className='text-gray-400 mt-4'>Explore All Trending Apps on the Market developed by us</p>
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
                <Link to='/apps' className='btn btn-first !text-white mt-8'>Show All</Link>
            </div>

        </div>





    );
};

export default Home;