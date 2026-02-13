import { useState } from "react";
import { X, Save, Calendar, User, CheckSquare } from 'lucide-react';

export const ItemModal = ({ item, onSubmit, onClose }) => {
    const [task, setTask] = useState(item ? item.task : '');
    const [assigned_to, setAssignedTo] = useState(item ? item.assigned_to : '');
    const [due_date, setDueDate] = useState(item ? item.due_date : '');

    const isEditing = !!item;

    console.log(due_date)

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden border-2 border-blue-300 animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="bg-blue-800 px-6 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-700 rounded-lg">
                            <CheckSquare className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">
                            {isEditing ? 'Edit Item' : 'Create New Item'}
                        </h1>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-blue-700 rounded-lg transition-colors duration-200"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                    {/* Task Input */}
                    <div className="space-y-2">
                        <label htmlFor="task" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <CheckSquare className="w-4 h-4 text-blue-700" />
                            Task
                        </label>
                        <input
                            id="task"
                            type="text"
                            value={task}
                            onChange={(e) => setTask(e.target.value)}
                            placeholder="Enter task description..."
                            className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 text-gray-800 placeholder:text-gray-400"
                        />
                    </div>

                    {/* Assigned To Input */}
                    <div className="space-y-2">
                        <label htmlFor="assigned_to" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <User className="w-4 h-4 text-blue-700" />
                            Assigned To
                        </label>
                        <input
                            id="assigned_to"
                            type="text"
                            value={assigned_to}
                            onChange={(e) => setAssignedTo(e.target.value)}
                            placeholder="Enter assignee name..."
                            className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 text-gray-800 placeholder:text-gray-400"
                        />
                    </div>

                    {/* Due Date Input */}
                    <div className="space-y-2">
                        <label htmlFor="due_date" className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <Calendar className="w-4 h-4 text-blue-700" />
                            Due Date
                        </label>
                        <input
                            id="due_date"
                            type="date"
                            value={due_date ? new Date(due_date).toLocaleDateString('en-CA') : ''}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 text-gray-800"
                        />
                    </div>

                    {/* Validation Message */}
                    {(!task.trim() || !assigned_to.trim() || !due_date) && (
                        <div className="bg-amber-50 border-2 border-amber-300 p-3">
                            <p className="text-xs text-amber-800">
                                Please fill in all fields to continue.
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t-2 border-gray-200 flex items-center justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 border-2 border-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSubmit({ id: item?.id, task, assigned_to, due_date })}
                        disabled={!task.trim() || !assigned_to.trim() || !due_date}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-700 disabled:hover:shadow-lg"
                    >
                        <Save className="w-5 h-5" />
                        {isEditing ? 'Update Item' : 'Create Item'}
                    </button>
                </div>
            </div>
        </div>
    );
}