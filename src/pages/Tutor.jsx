import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { addTutorRequest } from '../firebase/db';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';

export default function Tutor() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        contactName: '',
        targetClass: '5',
        subjects: '',
        timing: '',
        location: ''
    });

    if (!currentUser) {
        return (
            <div className="text-center py-20 animate-in fade-in">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <User className="w-8 h-8 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Please Log In</h2>
                <p className="mb-8 text-gray-600 max-w-md mx-auto">You need to be logged in to request a personal tutor.</p>
                <button
                    onClick={() => navigate('/login')}
                    className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors shadow-lg"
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
            await addTutorRequest(formData, currentUser.uid);
            alert('Tutor request submitted successfully!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Error submitting request. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-purple-100 rounded-lg">
                    <User className="w-6 h-6 text-purple-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800">Hire a Personal Tutor</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name</label>
                    <input
                        type="text"
                        name="contactName"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                        value={formData.contactName}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Class</label>
                    <select
                        name="targetClass"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
                        value={formData.targetClass}
                        onChange={handleChange}
                    >
                        {[5, 6, 7, 8, 9, 10, 11, 12].map(c => (
                            <option key={c} value={c}>Class {c}</option>
                        ))}
                        <option value="Medical">Medical</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject(s) Required</label>
                    <input
                        type="text"
                        name="subjects"
                        required
                        placeholder="e.g. Math, Physics, Chemistry"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                        value={formData.subjects}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Timing/Schedule</label>
                    <textarea
                        name="timing"
                        required
                        rows="2"
                        placeholder="e.g. Weekdays after 4 PM"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
                        value={formData.timing}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location (if in-person)</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="e.g. Home Address or Online"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                        value={formData.location}
                        onChange={handleChange}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-md disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : 'Submit Tutor Request'}
                </button>
            </form>
        </div>
    );
}
