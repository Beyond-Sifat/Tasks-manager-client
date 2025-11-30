const BASE_URL = "http://localhost:3000";

import React from 'react';

export const taskApi = {

    // Get all tasks
    getAllTasks: async () => {
        const response = await fetch(`${BASE_URL}/tasks`);
        if (!response.ok) throw new Error('Failed to fetch tasks');
        return response.json();
    },

    // Get single task
    getTask: async (id) => {
        const response = await fetch(`${BASE_URL}/tasks/${id}`);
        if (!response.ok) throw new Error('Failed to fetch task');
        return response.json();
    },

    createTask: async (taskData) => {
        const response = await fetch(`${BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        });
        if (!response.ok) throw new Error('Failed to create task');
        return response.json();
    },

    // Update task
    updateTask: async (id, taskData) => {
        const response = await fetch(`${BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        });
        if (!response.ok) throw new Error('Failed to update task');
        return response.json();
    },

    // Delete task
    deleteTask: async (id) => {
        const response = await fetch(`${BASE_URL}/tasks/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete task');
        return response.json();
    },

    // Mark as complete
    markComplete: async (id) => {
        const response = await fetch(`${BASE_URL}/tasks/${id}/complete`, {
            method: 'PATCH',
        });
        if (!response.ok) throw new Error('Failed to mark task complete');
        return response.json();
    },

    // Mark as pending
    markPending: async (id) => {
        const response = await fetch(`${BASE_URL}/tasks/${id}/pending`, {
            method: 'PATCH',
        });
        if (!response.ok) throw new Error('Failed to mark task pending');
        return response.json();
    },
};
