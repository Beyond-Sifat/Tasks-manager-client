import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { taskApi } from '../services/api';
import { useTasks } from '../hooks/useTasks';
import TaskForm from '../component/TaskForm';

const EditTask = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { updateTask } = useTasks();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const response = await taskApi.getTask(id);
                setTask(response.data);
            } catch (err) {
                setError('Failed to load task',err);
            } finally {
                setLoading(false);
            }
        };

        fetchTask();
    }, [id]);

    const handleSubmit = async (formData) => {
        setSubmitting(true);
        try {
            await updateTask(id, formData);
            navigate('/tasks');
        } catch (err) {
            alert('Failed to update task: ' + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Task</h1>
                <TaskForm
                    onSubmit={handleSubmit}
                    initialData={task}
                    loading={submitting}
                    submitText="Update Task"
                />
            </div>
        </div>
    );
};

export default EditTask;