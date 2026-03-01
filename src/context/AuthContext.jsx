import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Usuarios de demostración precargados
const DEMO_USERS = [
    {
        id: 'demo-cliente-1',
        email: 'cliente@demo.com',
        password: 'demo1234',
        role: 'cliente',
        name: 'Ana García',
        lastname: 'López',
        createdAt: '2024-01-15',
    },
    {
        id: 'demo-abogado-1',
        email: 'abogado@demo.com',
        password: 'demo1234',
        role: 'abogado',
        name: 'Carlos',
        lastname: 'Méndez',
        license: '12345',
        college: 'BMA',
        createdAt: '2024-01-10',
    },
];

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Cargar sesión guardada al iniciar
    useEffect(() => {
        const storedUser = localStorage.getItem('lexconecta_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('lexconecta_user');
            }
        }
        setLoading(false);
    }, []);

    // Obtener todos los usuarios registrados
    const getAllUsers = () => {
        const stored = localStorage.getItem('lexconecta_users');
        const storedUsers = stored ? JSON.parse(stored) : [];
        return [...DEMO_USERS, ...storedUsers];
    };

    // Login
    const login = (email, password) => {
        const allUsers = getAllUsers();
        const found = allUsers.find(
            (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (!found) {
            return { success: false, error: 'Correo o contraseña incorrectos.' };
        }
        const { password: _p, ...safeUser } = found;
        setUser(safeUser);
        localStorage.setItem('lexconecta_user', JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    };

    // Registro
    const register = ({ email, password, name, lastname, role, license, college }) => {
        const allUsers = getAllUsers();
        const exists = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
            return { success: false, error: 'Ya existe una cuenta con ese correo electrónico.' };
        }

        const newUser = {
            id: `user-${Date.now()}`,
            email,
            password,
            name,
            lastname,
            role,
            createdAt: new Date().toISOString(),
            ...(role === 'abogado' ? { license, college } : {}),
        };

        // Guardar en la lista de usuarios
        const storedUsers = localStorage.getItem('lexconecta_users');
        const usersArr = storedUsers ? JSON.parse(storedUsers) : [];
        usersArr.push(newUser);
        localStorage.setItem('lexconecta_users', JSON.stringify(usersArr));

        // Auto-login
        const { password: _p, ...safeUser } = newUser;
        setUser(safeUser);
        localStorage.setItem('lexconecta_user', JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    };

    // Logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('lexconecta_user');
    };

    const isAuthenticated = !!user;
    const isCliente = user?.role === 'cliente';
    const isAbogado = user?.role === 'abogado';

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, register, isAuthenticated, isCliente, isAbogado }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
}
