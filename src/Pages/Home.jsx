import React from 'react';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    console.log(data);

    return (
        <div>
            <h1 className='text-2xl'>home</h1>
            <button className='btn btn-first'>button</button>
        </div>
    );
};

export default Home;