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


const router = createBrowserRouter([
    {
        path: "/",
        errorElement: <ErrorPage />,
        element: <MainLayout></MainLayout>,
        children: [
            {
                index: true,
                loader: () => axios('../appData.json').then(data => data.data),
                Component: Home,
            },
            {
                path: '/apps',
                element: <Apps></Apps>
            },
            {
                path: '/installation',
                element: <Installation></Installation>
            },
            {
                path: '/error',
                Component: AppError
            },
            {
                path: '/appDetails',
                Component: AppDetails
            }
        ]
    },
]);

export default router;