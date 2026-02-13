'use client';

import { ClipboardList, Zap, CheckCircle2, FileText, ArrowRight, Sparkles, Clock, Users } from 'lucide-react';
import Footer from './components/Footer'
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-100 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-200 text-blue-900 px-4 py-2 rounded-lg mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Transform Meetings into Action</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Never Miss an Action Item
              <br />
              <span className="text-blue-800">
                From Your Meetings
              </span>
            </h1>
            <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              Paste your meeting transcript and instantly extract actionable tasks.
              Actionly uses smart parsing to identify who needs to do what, and by when.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                <span>Try It Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-blue-300 hover:border-blue-500 hover:shadow-lg transition-all duration-200">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Actionly?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Streamline your workflow with intelligent action item extraction
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-blue-50 p-8 border-2 border-blue-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-blue-700 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-blue-800 transition-colors">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Extract action items in seconds. Simply paste your transcript and let Actionly do the heavy lifting.
              </p>
            </div>
            <div className="group bg-blue-50 p-8 border-2 border-blue-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-blue-700 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-blue-800 transition-colors">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Detection</h3>
              <p className="text-gray-600 leading-relaxed">
                Automatically identifies tasks, assignees, and deadlines from natural conversation.
              </p>
            </div>
            <div className="group bg-blue-50 p-8 border-2 border-blue-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-blue-700 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-blue-800 transition-colors">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Team Collaboration</h3>
              <p className="text-gray-600 leading-relaxed">
                Keep everyone aligned with clear action items and ownership assignments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How to Generate Action Items
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps to transform your meeting notes into actionable tasks
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-blue-200">
                <div className="absolute -top-6 left-8 bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  1
                </div>
                <div className="mt-4 mb-6">
                  <div className="bg-blue-100 w-16 h-16 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-blue-700" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Paste Transcript</h3>
                <p className="text-gray-600 leading-relaxed">
                  Copy your meeting transcript from any source - Zoom, Teams, Google Meet, or manual notes.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-blue-200">
                <div className="absolute -top-6 left-8 bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  2
                </div>
                <div className="mt-4 mb-6">
                  <div className="bg-blue-100 w-16 h-16 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-blue-700" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI Processing</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our intelligent system analyzes the text and extracts tasks, owners, and deadlines automatically.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-blue-200">
                <div className="absolute -top-6 left-8 bg-blue-700 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  3
                </div>
                <div className="mt-4 mb-6">
                  <div className="bg-blue-100 w-16 h-16 flex items-center justify-center">
                    <ClipboardList className="w-8 h-8 text-blue-700" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Get Organized</h3>
                <p className="text-gray-600 leading-relaxed">
                  Review, edit, and manage your action items in a clean, organized dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-blue-700 p-12 shadow-2xl border-2 border-blue-800">
            <Clock className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Save Hours Every Week?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join teams who have transformed their meeting follow-ups with Actionly
            </p>
            <button className="bg-white text-blue-700 px-10 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:bg-blue-50 transition-all duration-200">
              Start Tracking Action Items
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
