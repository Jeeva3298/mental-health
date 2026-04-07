import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import PrivateRoute from './components/common/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Dashboard from './components/student/Dashboard';
// 👇 PASTE THE IMPORT HERE (after Dashboard import)
import AdminDashboard from './components/admin/AdminDashboard';
// Uncomment these as you create them
// import ResourceLibrary from './components/student/ResourceLibrary';
// import TherapyScheduling from './components/student/TherapyScheduling';
// import PeerForum from './components/student/PeerForum';
// import ResourceManagement from './components/admin/ResourceManagement';
// import SessionManagement from './components/admin/SessionManagement';
import './styles/App.css';

function App() {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  return (
    <Router>
      <div className="app">
        <Navbar user={user} setUser={setUser} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />
            <Route path="/about" element={<About />} />
            
            {/* Student Routes */}
            <Route path="/dashboard" element={
              <PrivateRoute user={user}>
                <Dashboard user={user} />
              </PrivateRoute>
            } />
            
            {/* 👇 PASTE THE ADMIN ROUTE HERE (after student routes, before the catch-all route) */}
            <Route path="/admin" element={
              <PrivateRoute user={user}>
                <AdminDashboard />
              </PrivateRoute>
            } />
            
            {/* Add other routes as you create components */}
            
            {/* Catch-all route - this should be LAST */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;