import React, { useState } from 'react';
import AdminDashboard from '../components/admin/AdminDashboard';
import Logo from '../components/Logo';

const ADMIN_PASSWORD = 'remar2024'; // Simple password for demo purposes

interface AdminProps {
    onNavigateHome: () => void;
}

const Admin: React.FC<AdminProps> = ({ onNavigateHome }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(sessionStorage.getItem('isAdminAuthenticated') === 'true');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [resetMessage, setResetMessage] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setResetMessage(''); // Clear reset message on login attempt
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            sessionStorage.setItem('isAdminAuthenticated', 'true');
            setError('');
        } else {
            setError('Senha incorreta. Tente novamente.');
        }
    };
    
    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('isAdminAuthenticated');
        onNavigateHome();
    };

    const handleForgotPassword = () => {
        // In a real app, this would trigger an API call. For this demo, we show a message.
        setError('');
        setResetMessage('Um link para redefinir a senha foi enviado para o email do administrador.');
    };

    if (!isAuthenticated) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-admin-bg-light font-roboto">
                <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-xl">
                    <div className="text-center">
                         <Logo className="h-16 mx-auto" />
                         <p className="text-gray-500 mt-2 text-lg font-semibold tracking-wider">ADMIN</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="password-input" className="sr-only">Password</label>
                            <input
                                id="password-input"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Senha"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-remar-green focus:border-remar-green transition"
                            />
                        </div>

                        <div className="text-right -mt-4">
                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="text-sm font-medium text-admin-dark hover:text-admin-accent transition-colors"
                            >
                                Esqueceu-se da senha?
                            </button>
                        </div>
                        
                        {error && <p className="text-red-500 text-sm text-center !mt-4">{error}</p>}
                        {resetMessage && <p className="text-green-600 text-sm text-center !mt-4">{resetMessage}</p>}

                        <button type="submit" className="w-full bg-admin-dark hover:bg-opacity-90 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                            Entrar
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return <AdminDashboard onLogout={handleLogout} />;
};

export default Admin;