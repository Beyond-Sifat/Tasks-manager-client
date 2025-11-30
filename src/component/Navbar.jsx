import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <nav className='bg-black text-white shadow-sm'>
            <div className='container mx-auto px-4'>
                <div className='flex justify-between items-center py-4'>
                    <Link to='/' className='text-xl font-bold'>Task Manager</Link>
                <div className='space-x-6'>
                    <Link className='hover:text-lg transition duration-1000' to='/'>Home</Link>
                    <Link className='hover:text-lg transition duration-1000' to='/tasks'>All task</Link>
                    <Link className='hover:text-lg transition duration-1000' to='/add-task'>Add Task</Link>
                </div>
                <div>
                    <Link className='font-semibold transition duration-200' to='/login'>Login</Link>
                </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;