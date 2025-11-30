import React from 'react';
import Home from '../pages/Home';
import Navbar from '../component/Navbar';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <>
            <Navbar />
            <div
            // className='min-h-[calc(100vh-325px)]'
            >
                <Outlet></Outlet>
            </div>
        </>
    );
};

export default MainLayout;