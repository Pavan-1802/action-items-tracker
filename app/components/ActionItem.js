import { formatDate } from "@/utils";

export default function ActionItem({ item, onMarkAsDone, onMarkAsPending, onDelete }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border border-blue-100">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>

            <div className="relative space-y-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 leading-tight mb-1">
                        {item.task}
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-medium">Assigned to</p>
                            <p className="text-sm font-semibold text-slate-700">{item.assigned_to}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-md">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 font-medium">Due date</p>
                            <p className="text-sm font-semibold text-slate-700">{formatDate(item.due_date)}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-blue-100">
                    <div className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide ${item.status === 'completed'
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                            : item.status === 'pending'
                                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md'
                                : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                        }`}>
                        {item.status === 'completed' ? '✓ Completed' :
                            item.status === 'pending' ? '○ Pending' :
                                '⟳ In Progress'}
                    </div>

                    {item.status === 'pending' && (
                        <button onClick={() => onMarkAsDone(item.id)} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 active:scale-95">
                            Mark as Done
                        </button>
                    )}
                    {item.status === 'completed' && (
                        <button onClick={() => onMarkAsPending(item.id)} className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg hover:from-slate-700 hover:to-slate-800 transition-all duration-200 active:scale-95">
                            Mark as In Progress
                        </button>
                    )}
                    <button onClick={() => onDelete(item.id)} className="px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg hover:from-slate-700 hover:to-slate-800 transition-all duration-200 active:scale-95">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}