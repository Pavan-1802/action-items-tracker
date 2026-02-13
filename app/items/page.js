'use client';
import { Plus, Sparkles, Loader2, Check, Clock, Trash2, Edit, AlertCircle, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import ConfirmationModal from '../components/ConfirmationModal';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GenerationModal from '../components/GenerationModal';
import { formatDate } from '@/utils';
import { ItemModal } from '../components/ItemModal';

export default function Items() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [itemToEdit, setItemToEdit] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState('all');

    const fetchItems = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/items');
            const data = await response.json();
            setItems(data);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id) => {
        setItemToDelete(id);
    };

    const handleConfirmDelete = async () => {
        const response = await fetch(`/api/items`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: itemToDelete }),
        });
        if (response.ok) {
            setItems((prevItems) => prevItems.filter((item) => item.id !== itemToDelete));
            setItemToDelete(null);
        }
    };

    const handleFilterChange = (filter) => {
        setFilter(filter);
    };

    const handleGenerateActionItems = async (transcript) => {
        setLoading(true);
        try {
            const response = await fetch('/api/generate-items', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ transcript }),
            });
            const data = await response.json();
            setItems(prevItems => [...prevItems, ...data]);
        } catch (error) {
            setError(error);
        } finally {
            setIsGenerating(false);
            setLoading(false);
        }
    };

    const handleSubmit = async (item) => {
        console.log(item.id);
        setLoading(true);
        const method = item.id ? 'PUT' : 'POST';
        try {
            const response = await fetch('/api/items', {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(item),
            });
            const data = await response.json();
            if (item.id) {
                setItems(prevItems => prevItems.map(prevItem => prevItem.id === data.id ? data : prevItem));
            } else {
                setItems(prevItems => [...prevItems, data]);
            }
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
            setIsModalOpen(false);
            setItemToEdit(null);
        }
    };

    const handleCancelDelete = () => {
        setItemToDelete(null);
    };

    const handleToggleStatus = async (id, status) => {
        const response = await fetch(`/api/items`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id, status }),
        });
        if (response.ok) {
            setItems((prevItems) => prevItems.map((item) => item.id === id ? { ...item, status } : item));
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div className="bg-blue-50">
            <Navbar />
            <div className="max-w-7xl min-h-screen mx-auto mb-8">
                <div className="my-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-blue-900 mb-6">
                        Action Items
                    </h1>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-800 text-white font-medium rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-900 transition-all duration-200"
                        >
                            <Plus className="w-5 h-5" />
                            Add Item
                        </button>
                        <button
                            onClick={() => setIsGenerating(true)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-700 transition-all duration-200"
                        >
                            <Sparkles className="w-5 h-5" />
                            Generate Action Items
                        </button>
                        <select
                            value={filter}
                            onChange={(e) => handleFilterChange(e.target.value)}
                            className="inline-flex items-center justify-center gap-2 px-2 py-2 text-black font-medium rounded-lg shadow-lg border-2"
                        >
                            <option value="all">All</option>
                            <option value="completed">Completed</option>
                            <option value="pending">Pending</option>
                        </select>
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center gap-3 p-8 bg-white border-2 border-blue-200 shadow-md mb-6">
                        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                        <span className="text-blue-700 font-medium">Loading...</span>
                    </div>
                )}

                {error && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 border-2 border-red-300 shadow-md mb-6">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <p className="text-red-700 font-medium">Error: {error.message}</p>
                    </div>
                )}

                <div className="bg-white border-2 border-blue-200 shadow-2xl overflow-hidden">
                    <div className="hidden lg:block overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-blue-800 text-white">
                                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Task</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Assigned To</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Due Date</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-blue-200">
                                {items.filter(item => item.status === filter || filter === 'all').map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className="hover:bg-blue-50 transition-colors duration-150"
                                    >
                                        <td className="px-6 py-4 text-blue-900 font-medium">{item.task}</td>
                                        <td className="px-6 py-4 text-blue-700">{item.assigned_to}</td>
                                        <td className="px-6 py-4 text-blue-700">{formatDate(item.due_date)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${item.status === 'pending'
                                                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                                : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                                }`}>
                                                {item.status === 'pending' ? (
                                                    <Clock className="w-3.5 h-3.5" />
                                                ) : (
                                                    <Check className="w-3.5 h-3.5" />
                                                )}
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {item.status === 'pending' ? (
                                                    <button
                                                        onClick={() => handleToggleStatus(item.id, 'completed')}
                                                        className="inline-flex items-center gap-1.5 p-1.5 bg-emerald-100 text-emerald-800 border border-emerald-300 text-sm font-medium rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-md hover:shadow-lg"
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleToggleStatus(item.id, 'pending')}
                                                        className="inline-flex items-center gap-1.5 p-1.5 bg-red-100 text-red-800 border border-red-300 text-sm font-medium rounded-lg hover:bg-red-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => setItemToEdit(item)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="lg:hidden divide-y divide-blue-200">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="p-5 hover:bg-blue-50 transition-colors duration-150"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-lg font-semibold text-blue-900 flex-1">{item.task}</h3>
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${item.status === 'pending'
                                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                            : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                            }`}>
                                            {item.status === 'pending' ? (
                                                <Clock className="w-3 h-3" />
                                            ) : (
                                                <Check className="w-3 h-3" />
                                            )}
                                            {item.status}
                                        </span>
                                    </div>

                                    <div className="space-y-1.5 text-sm text-blue-600">
                                        <p><span className="font-medium text-blue-700">Assigned to:</span> {item.assigned_to}</p>
                                        <p><span className="font-medium text-blue-700">Due date:</span> {formatDate(item.due_date)}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {item.status === 'pending' ? (
                                            <button
                                                onClick={() => handleMarkAsDone(item.id)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-all duration-200 shadow-md"
                                            >
                                                <Check className="w-4 h-4" />
                                                Mark as Done
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleMarkAsPending(item.id)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-all duration-200 shadow-md"
                                            >
                                                <Clock className="w-4 h-4" />
                                                Mark as Pending
                                            </button>
                                        )}
                                        <button
                                            onClick={() => setItemToEdit(item)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-md"
                                        >
                                            <Edit className="w-4 h-4" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-all duration-200 shadow-md"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {items.length === 0 && !loading && (
                    <div className="text-center py-12 bg-white border-2 border-blue-200 shadow-md mt-6">
                        <p className="text-blue-600 text-lg">No items yet. Click "Add Item" to get started!</p>
                    </div>
                )}
            </div>

            {itemToDelete && (
                <ConfirmationModal
                    message={`Are you sure you want to delete this item?`}
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                />
            )}
            {itemToEdit && (
                <ItemModal
                    item={itemToEdit}
                    onSubmit={handleSubmit}
                    onClose={() => setItemToEdit(null)}
                />
            )}
            {isModalOpen && (
                <ItemModal
                    item={itemToEdit}
                    onSubmit={handleSubmit}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
            {isGenerating && (
                <GenerationModal
                    onCancel={() => setIsGenerating(false)}
                    onConfirm={handleGenerateActionItems}
                />
            )}
            <Footer />
        </div>
    );
}