import React from 'react';
import { FaSquareXTwitter } from 'react-icons/fa6';
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import footerLogo from '../assets/logo.png'

const Footer = () => {
    return (

        <footer className=" sm:footer-horizontal bg-neutral text-neutral-content p-10 mt-20">
            <div className='footer max-w-[1440px] mx-auto  gap-5'>

                <div className='flex justify-between items-center w-full'>
                    <div className='flex justify-center'>
                        <a className="flex flex-row  justify-center items-center text-xl" href='/'>
                            <img className='h-[40px] w-auto' src={footerLogo} alt="" />
                            <span className='dark:text-white'>HERO.IO</span>
                        </a>
                    </div>
                    <div className='flex flex-col justify-center items-center '>
                        <h2>Social Links</h2>
                        <div className='flex gap-4 '>
                            <a href="#"><FaSquareXTwitter /></a>
                            <a href="#"><FaLinkedin /></a>
                            <a href="#"><FaFacebook /></a>
                        </div>
                    </div>
                </div>

                <aside className='flex w-full place-content-center text-center'>
                    <p>Copyright © {new Date().getFullYear()} -  All right reserved</p>
                </aside>

            </div>
        </footer>
    )


};

export default Footer;