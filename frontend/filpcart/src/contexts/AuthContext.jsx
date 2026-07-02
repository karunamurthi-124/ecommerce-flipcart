import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'token';

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => {
        try {
            return localStorage.getItem(TOKEN_KEY) || '';
        } catch {
            return '';
        }
    });

    useEffect(() => {
        try {
            if (token) localStorage.setItem(TOKEN_KEY, token);
            else localStorage.removeItem(TOKEN_KEY);
        } catch {
            // ignore
        }
    }, [token]);

    const value = useMemo(() => {
        return {
            token,
            isAuthenticated: Boolean(token),
            login: (newToken) => {
                if (typeof newToken === 'string' && newToken.trim()) {
                    setToken(newToken);
                    return;
                }
                setToken('');
            },
            logout: () => {
                setToken('');
            },
        };
    }, [token]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}

