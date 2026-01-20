import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Verification from './pages/Verification';
import Mototaxistas from './pages/Mototaxistas';
import Zones from './pages/Zones';
import Login from './pages/Login';

function App() {
    // TODO: Implement proper auth state management
    const isAuthenticated = true;

    if (!isAuthenticated) {
        return (
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        );
    }

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="verification" element={<Verification />} />
                <Route path="mototaxistas" element={<Mototaxistas />} />
                <Route path="zones" element={<Zones />} />
            </Route>
            <Route path="/login" element={<Login />} />
        </Routes>
    );
}

export default App;
