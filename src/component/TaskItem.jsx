import { Link } from "react-router";

const TaskItem = ({ task, onDelete, onToggleStatus }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-200">
            <div className="flex justify-between items-start mb-3">
                <h3 className={`text-lg font-semibold ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {task.title}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${task.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {task.status}
                </span>
            </div>

            {task.description && (
                <p className="text-gray-600 mb-4 text-sm">
                    {task.description}
                </p>
            )}

            <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
                <span>Updated: {new Date(task.updated_at).toLocaleDateString()}</span>
            </div>

            <div className="flex space-x-2 mt-4">
                <button
                    onClick={() => onToggleStatus(task.id, task.status)}
                    className={`px-3 py-1 text-xs rounded ${task.status === 'completed'
                            ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        } transition duration-200`}
                >
                    {task.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
                </button>

                <Link
                    to={`/edit-task/${task.id}`}
                    className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-200"
                >
                    Edit
                </Link>

                <button
                    onClick={() => onDelete(task.id)}
                    className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition duration-200"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskItem;