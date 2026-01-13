import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { addMedicalAdmission } from '../firebase/db';
import { useNavigate } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

export default function Medical() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        studentName: '',
        parentName: '',
        mobile: '',
        email: '',
        currentSchool: '',
        programType: 'Class 11 Medical',
        previousPercentage: ''
    });

    if (!currentUser) {
        return (
            <div className="text-center py-20 animate-in fade-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Stethoscope className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Please Log In</h2>
                <p className="mb-8 text-gray-600 max-w-md mx-auto">You need to be logged in to submit a medical coaching application.</p>
                <button
                    onClick={() => navigate('/login')}
                    className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors shadow-lg"
                >
                    Go to Login
                </button>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await addMedicalAdmission(formData, currentUser.uid);
            alert('Medical coaching application submitted successfully!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Error submitting application. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-green-100 rounded-lg">
                    <Stethoscope className="w-6 h-6 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800">Medical Coaching Admissions</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                        <input
                            type="text"
                            name="studentName"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            value={formData.studentName}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Parent/Guardian Name</label>
                        <input
                            type="text"
                            name="parentName"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            value={formData.parentName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                        <input
                            type="tel"
                            name="mobile"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            value={formData.mobile}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current School/Institution</label>
                    <input
                        type="text"
                        name="currentSchool"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                        value={formData.currentSchool}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Program Type</label>
                    <select
                        name="programType"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white"
                        value={formData.programType}
                        onChange={handleChange}
                    >
                        <option value="Class 11 Medical">Class 11 Medical Coaching</option>
                        <option value="Class 12 Medical">Class 12 Medical Coaching</option>
                        <option value="Troopers/Advanced">Troopers/Advanced Batch</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Previous Academic Percentage/Grade (Optional)</label>
                    <input
                        type="text"
                        name="previousPercentage"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                        value={formData.previousPercentage}
                        onChange={handleChange}
                        placeholder="e.g. 85% or A Grade"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-md disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : 'Submit Medical Application'}
                </button>
            </form>
        </div>
    );
}
