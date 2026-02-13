'use client';
import { ClipboardList } from 'lucide-react'
export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-2 mb-4 md:mb-0">
                        <ClipboardList className="w-6 h-6 text-blue-400" />
                        <span className="text-xl font-bold text-white">Actionly</span>
                    </div>
                    <p className="text-sm text-gray-400">
                        © 2026 Actionly. Transforming meetings into action.
                    </p>
                </div>
            </div>
        </footer>
    );
}