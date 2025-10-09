import demoImg from '../assets/demo-app (2).webp'
import { FaDownload, FaStar } from 'react-icons/fa';
import { BiSolidLike } from 'react-icons/bi';
import React from 'react';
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

const AppDetails = () => {

    const data = [
        {
            name: '5 star',

            rating: 5000,

        },
        {
            name: '4 star',

            rating: 4000,

        },
        {
            name: '3 star',

            rating: 3000,

        },
        {
            name: '2 star',

            rating: 2000,

        },
        {
            name: '1 star',

            rating: 500,

        },

    ];


    return (
        <div className=' max-w-[1440px] mx-auto flex gap-6 px-3 md:px-0 '>
            <div className='flex flex-col w-full '>
                <div className='flex flex-col md:flex-row gap-12'>
                    <div className='w-auto flex justify-center items-center'>
                        <img src={demoImg} alt="" />
                    </div >
                    <div className='w-auto flex flex-col gap-3'>
                        <h2 className='text-2xl font-bold'>SmPlan:ToDo List with Reminder</h2>
                        <p className='text-primary'><span className='text-gray-400'>Developed by</span> <span className='font-semibold'>productive.io</span></p>
                        <hr className='text-gray-300 pb-4' />
                        <div className='flex gap-5 md:gap-20'>
                            <div className='flex flex-col'>
                                <span className='text-success text-3xl'><FaDownload /></span>
                                <p><small>Downloads</small></p>
                                <p className='text-3xl font-bold'>8M</p>
                            </div>
                            <div className='flex flex-col'>
                                <span className='text-warning text-3xl'><FaStar /></span>
                                <p><small>Average Ratings</small></p>
                                <p className='text-3xl font-bold'>4.9</p>
                            </div>
                            <div className='flex flex-col'>
                                <span className='text-primary text-3xl'><BiSolidLike /></span>
                                <p><small>Total Reviews</small></p>
                                <p className='text-3xl font-bold'>54K</p>
                            </div>
                        </div>
                        <div>
                            <button className='btn btn-success !text-white'>Install Now (291 MB) </button>
                        </div>
                    </div>
                </div>
                <hr className='text-gray-300 my-4' />
                <div>
                    <h3 className='text-2xl font-semibold mb-3'>Ratings</h3>
                    <div className='w-full h-96'>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart
                                layout="vertical"
                                width={500}
                                height={400}
                                data={data}
                                margin={{
                                    top: 20,
                                    right: 20,
                                    bottom: 20,
                                    left: 20,
                                }}
                            >
                                <CartesianGrid stroke="#f5f5f5" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" scale="band" />
                                <Tooltip />
                                <Legend />

                                <Bar dataKey="rating" barSize={20} fill="oklch(80% 0.19 84)" />

                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <hr className='text-gray-300 my-4' />
                <div>
                    <h4 className='text-2xl font-semibold mb-3'>Description</h4>
                    <p>This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest.

                        A unique feature of this app is the integration of task lists with timers. You can assign each task to a specific Pomodoro session, making your schedule more structured. The built-in analytics show not only how much time you’ve worked but also which tasks consumed the most energy. This allows you to reflect on your efficiency and adjust your workflow accordingly. The app also includes optional background sounds such as white noise, nature sounds, or instrumental music to create a distraction-free atmosphere.

                        For people who struggle with procrastination, the app provides motivational streaks and achievements. Completing multiple Pomodoro sessions unlocks milestones, giving a sense of accomplishment. This gamified approach makes focusing more engaging and less like a chore. Whether you’re studying for exams, coding, writing, or handling office work, the app adapts to your routine. By combining focus tracking, task management, and motivational tools, this Pomodoro app ensures that you not only work harder but also smarter. It is a personal trainer for your brain, keeping you disciplined, refreshed, and productive throughout the day.</p>
                </div>
            </div>

        </div >
    );
};

export default AppDetails;