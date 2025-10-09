import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import errorImg from '../assets/error-404.png'
import { Link } from 'react-router';


const ErrorPage = () => {

    return (
        <>
            <Header></Header>
            <div className='max-w-[1440px] mx-auto flex flex-col place-content-center place-items-center'>
                <img src={errorImg} alt="" />
                <div>
                    <h2 className='text-5xl font-bold text-center pt-4'>Oops, page not found!</h2>
                    <p className='text-gray-400 mt-4 text-center'>The page you are looking for is not available.</p>
                </div>
                <Link to='/' className='btn btn-first !text-white mt-8'>Go Back</Link>

            </div>
            <Footer></Footer>
        </>
    );
};

export default ErrorPage;