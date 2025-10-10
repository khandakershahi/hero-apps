// src/routes.jsx
import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import MainLayout from '../Layouts/MainLayout';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';
import axios from 'axios';
import ErrorPage from '../Pages/ErrorPage';
import AppError from '../Pages/AppError';
import AppDetails from '../Pages/AppDetails';
import Loading from '../components/Loading';

const router = createBrowserRouter([
    {
        path: '/',
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <Loading />,
        element: <MainLayout />,
        children: [
            {
                index: true,
                loader: () => axios('../appData.json').then((data) => data.data),
                Component: Home,
            },
            {
                path: '/apps',
                loader: () => axios('../appData.json').then((data) => data.data),
                element: <Apps />,
            },
            {
                path: '/installation',
                loader: () => axios('../appData.json').then((data) => data.data),
                element: <Installation />,
            },
            {
                path: '/appdetails/:id',
                loader: () => axios('../appData.json').then((data) => data.data),
                errorElement: <AppError />,
                Component: AppDetails,
            },
        ],
    },
]);

export default router;