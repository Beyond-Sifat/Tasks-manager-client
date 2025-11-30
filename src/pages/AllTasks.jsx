import { useState } from 'react';
import TaskList from '../component/TaskList';
import { useTasks } from '../hooks/useTasks';

const AllTasks = () => {
    const { tasks, loading, error, deleteTask, toggleTaskStatus } = useTasks();
    const [filter, setFilter] = useState('all');

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.status === 'completed';
        if (filter === 'pending') return task.status === 'pending';
        return true;
    });

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await deleteTask(id);
            } catch (err) {
                alert('Failed to delete task: ' + err.message);
            }
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        try {
            await toggleTaskStatus(id, currentStatus);
        } catch (err) {
            alert('Failed to update task status: ' + err.message);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">All Tasks</h1>
                <div className="flex space-x-2">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="all">All Tasks</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            <TaskList
                tasks={filteredTasks}
                loading={loading}
                error={error}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
            />
        </div>
    );
};

export default AllTasks;