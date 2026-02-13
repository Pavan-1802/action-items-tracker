'use client';
import Link from 'next/link';
import { ClipboardList } from 'lucide-react'

export default function Navbar() {
    return (
        <nav className="bg-white border-b-2 border-blue-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="flex items-center space-x-2">
                        <ClipboardList className="w-8 h-8 text-blue-700" />
                        <span className="text-2xl font-bold text-blue-900">
                            Actionly
                        </span>
                    </Link>
                    <div className="flex space-x-4">
                        <Link href="/items" className="bg-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-800 hover:shadow-lg transition-all duration-200">
                            Get Started
                        </Link>
                        <Link href="/status" className="bg-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-800 hover:shadow-lg transition-all duration-200">
                            Monitor Health
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}