import React from 'react';
import { FaSquareXTwitter } from 'react-icons/fa6';
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='flex flex-col justify-between  dark:bg-[#001931] p-8'>
            <div className='flex justify-between'>
                <div>
                    <a className="btn btn-ghost text-xl" href='/'>
                        <img className='h-[40px] w-auto' src="https://i.ibb.co.com/PsZv0mcZ/logo.png" alt="" />
                        <span className='text-white'>HERO.IO</span>
                    </a>
                </div>
                <div className='flex flex-col'>
                    <h2>Social Links</h2>
                    <div className='flex gap-4 '>
                        <a href="#"><FaSquareXTwitter /></a>
                        <a href="#"><FaLinkedin /></a>
                        <a href="#"><FaFacebook /></a>
                    </div>
                </div>
            </div>
            <div className='text-center py-8'>
                <h3>Copyright © 2025 - All right reserved</h3>
            </div>
        </div>
    );
};

export default Footer;