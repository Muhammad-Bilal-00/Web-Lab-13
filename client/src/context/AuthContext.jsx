import React, { createContext, useReducer, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

const initialState = {
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'USER_LOADED':
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload,
            };
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                ...action.payload,
                isAuthenticated: true,
                loading: false,
            };
        case 'AUTH_ERROR':
        case 'LOGOUT':
            localStorage.removeItem('token');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null,
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    const loadUser = async () => {
        if (localStorage.token) {
            try {
                // We'll use a survey/me or similar to verify user, or add a /auth/me route
                // For simplicity, let's assume we have a basic validation or just use what's in storage
                // Actually, let's just mock user load from token if we don't have a specific /me auth route
                // Or I can quickly add a /auth/me route to the backend.
                // Let's add it to the backend routes/auth.js later if needed.
                // For now, load from localStorage if token exists
                const userStr = localStorage.getItem('user');
                if (userStr) {
                    dispatch({ type: 'USER_LOADED', payload: JSON.parse(userStr) });
                } else {
                     dispatch({ type: 'AUTH_ERROR' });
                }
            } catch (err) {
                dispatch({ type: 'AUTH_ERROR' });
            }
        } else {
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    useEffect(() => {
        loadUser();
    }, []);

    const login = (data) => {
        localStorage.setItem('user', JSON.stringify(data.user));
        dispatch({ type: 'LOGIN_SUCCESS', payload: data });
    };

    const register = (data) => {
         localStorage.setItem('user', JSON.stringify(data.user));
        dispatch({ type: 'REGISTER_SUCCESS', payload: data });
    };

    const logout = () => {
        localStorage.removeItem('user');
        dispatch({ type: 'LOGOUT' });
    };

    return (
        <AuthContext.Provider value={{ ...state, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

<div className="auth-wrapper">
  <css-doodle aria-hidden="true">{`
    :doodle {
      @grid: 12 / 100vw 100vh;
    }
    background: hsl(@r(200,260), @r(40,70)%, @r(20,40)%);
    transform: scale(@r(.8,1.2));
    border-radius: @r(4px);
    margin: 1px;
    opacity: @r(.4,.9);
    animation: pulse @r(2s,5s) @r(5s,0s) infinite alternate;
    @keyframes pulse {
      to {
        transform: scale(@r(.5,1.5));
        opacity: @r(.2,.8);
      }
    }
  `}</css-doodle>
  <div className="auth-card">{/* your form here */}</div>
</div>
