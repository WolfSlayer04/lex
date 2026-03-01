import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Ruta protegida - Solo usuarios autenticados pueden acceder.
 * Si no está logueado → redirige a /login.
 */
export function PrivateRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex flex-1 items-center justify-center py-24">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Cargando...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}

/**
 * Ruta solo para CLIENTES.
 * Si es abogado → redirige a su dashboard.
 * Si no está logueado → redirige a /login.
 */
export function ClienteRoute({ children }) {
    const { isAuthenticated, isCliente, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex flex-1 items-center justify-center py-24">
                <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (!isCliente) {
        return <Navigate to="/abogado/dashboard" replace />;
    }

    return children;
}

/**
 * Ruta solo para ABOGADOS.
 * Si es cliente → redirige a su dashboard.
 * Si no está logueado → redirige a /login.
 */
export function AbogadoRoute({ children }) {
    const { isAuthenticated, isAbogado, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex flex-1 items-center justify-center py-24">
                <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (!isAbogado) {
        return <Navigate to="/cliente/dashboard" replace />;
    }

    return children;
}
