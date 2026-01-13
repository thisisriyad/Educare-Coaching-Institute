import { Link } from 'react-router-dom';
import { GraduationCap, Stethoscope, User, ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div className="space-y-12 animate-in fade-in duration-500">
            <section className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] opacity-10 bg-cover bg-center"></div>
                <div className="relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Welcome to <span className="text-blue-200">Educare</span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
                        Empowering students from Class 5 to 12 and aspiring medical professionals to achieve their academic dreams through excellence in coaching.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/admissions" className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg text-lg">
                            Apply for Admission
                        </Link>
                        <Link to="/medical" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all transform hover:scale-105 shadow-lg text-lg backdrop-blur-sm">
                            Medical Batches
                        </Link>
                    </div>
                </div>
            </section>

            <section className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <GraduationCap className="w-7 h-7 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">General Admissions</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Comprehensive coaching for students from Class 5 to 12. We focus on building a strong conceptual foundation for your future academic success.
                    </p>
                    <Link to="/admissions" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        Start Application <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                    <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Stethoscope className="w-7 h-7 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Medical Coaching</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Specialized, high-intensity programs for NEET and medical entrance exams. Dedicated batches for Class 11, 12, and Troopers (Droppers).
                    </p>
                    <Link to="/medical" className="text-green-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        Join Medical Batch <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <User className="w-7 h-7 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Personal Tutor</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Need one-on-one attention? Request a personal tutor tailored to your specific subject requirements and schedule preferences.
                    </p>
                    <Link to="/tutor" className="text-purple-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        Find a Tutor <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
