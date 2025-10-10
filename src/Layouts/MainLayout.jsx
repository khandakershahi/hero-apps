import React from 'react';
import Header from '../components/Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../components/Footer';
import Loading from '../components/Loading';

const MainLayout = () => {
    const navigation = useNavigation();

    const isLoading = navigation.state === 'loading';

    return (
        <div className="max-w-full">
            <Header />
            <div className="">
                {isLoading ? <Loading /> : <Outlet />}
            </div>
            <Footer />
        </div>
    );
};

export default MainLayout;
