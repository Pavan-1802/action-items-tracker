'use client';

import { useState, useEffect } from 'react';
import { Activity, Database, Cpu, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function HealthPage() {
    const [healthData, setHealthData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastChecked, setLastChecked] = useState(null);

    const fetchHealthStatus = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/status');
            const data = await response.json();
            setHealthData(data);
            setLastChecked(new Date());
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHealthStatus();
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'healthy':
                return <CheckCircle className="w-6 h-6 text-green-600" />;
            case 'unhealthy':
                return <XCircle className="w-6 h-6 text-red-600" />;
            default:
                return <AlertCircle className="w-6 h-6 text-yellow-600" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'healthy':
                return 'border-green-500 bg-green-50';
            case 'unhealthy':
                return 'border-red-500 bg-red-50';
            default:
                return 'border-yellow-500 bg-yellow-50';
        }
    };

    const services = healthData ? [
        {
            name: 'Backend API',
            icon: <Activity className="w-8 h-8 text-blue-700" />,
            status: healthData.backend?.status,
            message: healthData.backend?.message,
        },
        {
            name: 'Database',
            icon: <Database className="w-8 h-8 text-blue-700" />,
            status: healthData.database?.status,
            message: healthData.database?.message,
        },
        {
            name: 'LLM Connection',
            icon: <Cpu className="w-8 h-8 text-blue-700" />,
            status: healthData.llm?.status,
            message: healthData.llm?.message,
        },
    ] : [];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-blue-900 mb-2">System Health Monitor</h1>
                    <p className="text-gray-600">Real-time status of all critical services</p>
                </div>

                {/* Overall Status Card */}
                {healthData && (
                    <div className={`mb-8 p-6 border-2 rounded-lg ${healthData.overall === 'healthy'
                            ? 'border-green-500 bg-green-50'
                            : 'border-red-500 bg-red-50'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                {healthData.overall === 'healthy' ? (
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                ) : (
                                    <XCircle className="w-10 h-10 text-red-600" />
                                )}
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        {healthData.overall === 'healthy' ? 'All Systems Operational' : 'System Degraded'}
                                    </h2>
                                    <p className="text-sm text-gray-600">
                                        Last checked: {lastChecked?.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={fetchHealthStatus}
                                disabled={loading}
                                className="flex items-center space-x-2 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                                <span>Refresh</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="mb-8 p-6 border-2 border-red-500 bg-red-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <XCircle className="w-6 h-6 text-red-600" />
                            <p className="text-red-800 font-medium">Error: {error}</p>
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {loading && !healthData && (
                    <div className="flex justify-center items-center py-20">
                        <div className="text-center">
                            <RefreshCw className="w-12 h-12 text-blue-700 animate-spin mx-auto mb-4" />
                            <p className="text-gray-600">Checking system health...</p>
                        </div>
                    </div>
                )}

                {/* Service Status Cards */}
                {!loading && healthData && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={`p-6 border-2 rounded-lg shadow-sm transition-all hover:shadow-md ${getStatusColor(service.status)}`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    {service.icon}
                                    {getStatusIcon(service.status)}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                                <p className="text-sm text-gray-700 capitalize mb-2">
                                    Status: <span className="font-semibold">{service.status}</span>
                                </p>
                                <p className="text-sm text-gray-600">{service.message}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Technical Details */}
                {healthData && (
                    <div className="mt-8 p-6 bg-white border-2 border-gray-200 rounded-lg">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Technical Details</h3>
                        <div className="bg-gray-50 p-4 rounded border border-gray-200 overflow-x-auto">
                            <pre className="text-sm text-gray-700">
                                {JSON.stringify(healthData, null, 2)}
                            </pre>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
