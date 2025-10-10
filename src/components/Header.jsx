import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { Link, NavLink } from 'react-router';
import Logo from '../assets/logo.png';

const Header = () => {
    const links = <>
        <NavLink to='/'><li className='m-2 text-xl'>Home</li></NavLink>
        <NavLink to='/apps'><li className='m-2 text-xl'>Apps</li></NavLink>
        <NavLink to='/installation'><li className='m-2 text-xl'>Installation</li></NavLink>
    </>
    return (
        <div className='navbar bg-base-100 shadow-sm py-4 mb-20  max-w-full'>
            <div className="w-[1440px] mx-auto flex justify-between flex-row">

                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {
                                links
                            }

                        </ul>
                    </div>
                    <a className=" flex justify-center items-center text-xl" href='/'>
                        <img className='h-[40px] w-auto' src={Logo} alt="" />
                        <span className='text-primary font-bold'>HERO.IO</span>
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn btn-first !text-white" href='https://github.com/khandakershahi'><FaGithub></FaGithub> Contribute</a>
                </div>
            </div>
        </div>

    );
};

export default Header;