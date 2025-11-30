import { useState } from 'react';
import TaskForm from '../component/TaskForm';
import { useNavigate } from 'react-router';
import { useTasks } from '../hooks/useTasks';

const AddTask = () => {
    const navigate = useNavigate();
    const { addTask } = useTasks();
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (formData) => {
        setSubmitting(true);
        try {
            await addTask(formData);
            navigate('/tasks');
        } catch (err) {
            alert('Failed to create task: ' + err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-black mb-8">Create New Task</h1>
                <TaskForm
                    onSubmit={handleSubmit}
                    loading={submitting}
                    submitText="Create Task"
                />
            </div>
        </div>
    );
};

export default AddTask;