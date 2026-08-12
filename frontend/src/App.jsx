import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Purchases from './pages/Purchases';
import Transfers from './pages/Transfers';
import Assignments from './pages/Assignments';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="mams-app-shell">
          <Sidebar />
          <main className="mams-main-content">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/purchases" element={<ProtectedRoute roles={['ADMIN', 'LOGISTICS_OFFICER']}><Purchases /></ProtectedRoute>} />
              <Route path="/transfers" element={<ProtectedRoute roles={['ADMIN', 'LOGISTICS_OFFICER']}><Transfers /></ProtectedRoute>} />
              <Route path="/assignments" element={<ProtectedRoute roles={['ADMIN', 'BASE_COMMANDER']}><Assignments /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}