'use client';
import { useState } from "react";
import { Sparkles, X, FileText } from 'lucide-react';

export default function GenerationModal({ onConfirm, onCancel }) {
    const [transcript, setTranscript] = useState('');

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border-2 border-blue-300 animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="bg-blue-700 px-6 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white">Generate Action Items</h1>
                    </div>
                    <button
                        onClick={onCancel}
                        className="p-2 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                    {/* Instructions */}
                    <div className="bg-blue-50 border-2 border-blue-300 p-4">
                        <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-blue-900">Paste your transcript below</p>
                                <p className="text-xs text-blue-700 mt-1">
                                    We'll analyze the content and generate actionable items automatically.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Textarea */}
                    <div className="space-y-2">
                        <label htmlFor="transcript" className="block text-sm font-semibold text-gray-700">
                            Transcript
                        </label>
                        <textarea
                            id="transcript"
                            value={transcript}
                            onChange={(e) => setTranscript(e.target.value)}
                            placeholder="Paste your meeting transcript, notes, or conversation here..."
                            className="w-full h-64 px-4 py-3 border-2 border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 resize-none text-gray-800 placeholder:text-gray-400"
                        />
                        <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{transcript.length} characters</span>
                            {transcript.length > 0 && (
                                <span className="text-blue-600 font-medium">Ready to generate</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t-2 border-gray-200 flex items-center justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-5 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-white hover:shadow-md transition-all duration-200 border-2 border-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onConfirm(transcript)}
                        disabled={!transcript.trim()}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-700 disabled:hover:shadow-lg"
                    >
                        <Sparkles className="w-5 h-5" />
                        Generate Items
                    </button>
                </div>
            </div>
        </div>
    );
}