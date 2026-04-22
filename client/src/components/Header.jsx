import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <motion.header 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="glass-card" 
            style={{ 
                margin: '1rem', 
                padding: '0.75rem 2rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                position: 'sticky',
                top: '1rem',
                zIndex: 1000,
                borderRadius: '16px'
            }}
        >
            <Link to="/survey" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={24} color="#22d3ee" />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>LifePulse</h2>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                    Welcome, <strong style={{ color: 'white' }}>{user?.name}</strong>
                </span>
                <button 
                    onClick={handleLogout} 
                    className="btn-outline" 
                    style={{ 
                        padding: '0.5rem 1rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        fontSize: '0.9rem'
                    }}
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </div>
        </motion.header>
    );
};

export default Header;
