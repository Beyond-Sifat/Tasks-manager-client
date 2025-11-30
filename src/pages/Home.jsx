import React from 'react';
import { Link } from 'react-router';
import { useTasks } from '../hooks/useTasks';

const Home = () => {

    const { tasks, loading } = useTasks();

    const pendingTasks = tasks.filter(task => task.status === 'pending');
    const completedTasks = tasks.filter(task => task.status === 'completed');
    return (
        <div className='container mx-auto px-4 py-8'>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-black mb-4">
                    Welcome to Task Manager
                </h1>
                <p className="text-xl text-gray-800 mb-8">
                    Organize your tasks efficiently and boost your productivity
                </p>
                <Link to="/add-task" className="bg-black text-white px-6 py-3 rounded-lg font-semibold">
                    Create Your First Task
                </Link>
            </div>
            {!loading && (
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="bg-blue-100 text-blue-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold">{tasks.length}</span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Total Tasks</h3>
                    </div>

                    <div className="text-center">
                        <div className="bg-yellow-100 text-yellow-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold">{pendingTasks.length}</span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Pending Tasks</h3>
                    </div>

                    <div className="text-center">
                        <div className="bg-green-100 text-green-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold">{completedTasks.length}</span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Completed Tasks</h3>
                    </div>
                </div>
            )}
        </div>
    );
};


export default Home;