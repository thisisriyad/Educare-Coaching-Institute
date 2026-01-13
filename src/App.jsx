import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Admissions from './pages/Admissions';
import Medical from './pages/Medical';
import Tutor from './pages/Tutor';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/medical" element={<Medical />} />
            <Route path="/tutor" element={<Tutor />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
