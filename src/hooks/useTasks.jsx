import { useState, useEffect } from 'react';
import { taskApi } from '../services/api';

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Load all tasks
    const loadTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await taskApi.getAllTasks();
            setTasks(response.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Add new task
    const addTask = async (taskData) => {
        try {
            await taskApi.createTask(taskData);
            await loadTasks(); // Reload tasks
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Update task
    const updateTask = async (id, taskData) => {
        try {
            await taskApi.updateTask(id, taskData);
            await loadTasks(); // Reload tasks
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            await taskApi.deleteTask(id);
            await loadTasks(); // Reload tasks
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Toggle task status
    const toggleTaskStatus = async (id, currentStatus) => {
        try {
            if (currentStatus === 'pending') {
                await taskApi.markComplete(id);
            } else {
                await taskApi.markPending(id);
            }
            await loadTasks(); // Reload tasks
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return {
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        refetch: loadTasks,
    };
};