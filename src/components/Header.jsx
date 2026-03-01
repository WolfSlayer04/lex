import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated, user, logout } = useAuth();
    const isSearchPage = location.pathname.includes('/buscar');

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    // Cerrar menú al hacer click fuera
    useEffect(() => {
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate('/');
    };

    const initials = user
        ? `${user.name?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase()
        : '';

    const dashboardPath = user?.role === 'abogado' ? '/abogado/dashboard' : '/cliente/dashboard';

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-solid border-slate-200 dark:border-surface-border bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md px-4 py-3 lg:px-10 w-full transition-all">
            <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-3 text-slate-900 dark:text-white hover:opacity-80 transition-opacity">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-3xl">balance</span>
                    </div>
                    <h2 className="text-xl font-bold leading-tight tracking-tight">LexConecta</h2>
                </Link>

                {/* Barra de búsqueda en desktop */}
                <div className={`hidden lg:flex transition-all duration-300 ease-in-out ${location.pathname === '/' ? 'opacity-0 w-0 overflow-hidden pointer-events-none' : 'w-full max-w-md opacity-100'}`}>
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </div>
                        <input
                            className="block w-full rounded-lg border-none bg-slate-100 dark:bg-background-dark py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary"
                            placeholder="Buscar abogados, especialidades..."
                            type="text"
                        />
                    </div>
                </div>
            </div>

            {/* Right side */}
            <div className="hidden lg:flex flex-1 justify-end gap-8 items-center">
                <nav className="flex items-center gap-6">
                    <Link to="/buscar" className={`text-sm font-medium hover:text-primary transition-colors ${isSearchPage ? 'text-primary font-bold' : 'text-slate-600 dark:text-slate-300'}`}>
                        Buscar Abogados
                    </Link>
                    <Link to="/areas-de-practica" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">
                        Áreas de Práctica
                    </Link>
                    <Link to="/para-abogados" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">
                        Para Abogados
                    </Link>
                </nav>

                <div className="flex items-center gap-4 border-l border-slate-200 dark:border-surface-border pl-6">
                    {isAuthenticated && user ? (
                        /* Avatar + Dropdown */
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setMenuOpen((v) => !v)}
                                className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-primary/50 hover:shadow-sm transition-all"
                            >
                                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white text-xs font-black">
                                    {initials}
                                </div>
                                <span className="max-w-[100px] truncate">{user.name}</span>
                                <span className={`material-symbols-outlined text-[18px] text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`}>
                                    expand_more
                                </span>
                            </button>

                            {/* Dropdown Menu */}
                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border shadow-xl overflow-hidden animate-fade-in">
                                    {/* User Info */}
                                    <div className="px-4 py-3 border-b border-slate-100 dark:border-surface-border">
                                        <p className="text-xs text-slate-500">Sesión iniciada como</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name} {user.lastname}</p>
                                        <span className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-bold ${user.role === 'abogado' ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300' : 'bg-primary/10 text-primary'}`}>
                                            <span className="material-symbols-outlined text-[12px]">
                                                {user.role === 'abogado' ? 'gavel' : 'person'}
                                            </span>
                                            {user.role === 'abogado' ? 'Abogado' : 'Cliente'}
                                        </span>
                                    </div>

                                    {/* Links */}
                                    <div className="py-2">
                                        <Link
                                            to={dashboardPath}
                                            onClick={() => setMenuOpen(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-background-dark hover:text-primary transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">dashboard</span>
                                            Mi Dashboard
                                        </Link>
                                        <Link
                                            to="/perfil"
                                            onClick={() => setMenuOpen(false)}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-background-dark hover:text-primary transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                                            Mi Perfil
                                        </Link>
                                        {user.role === 'cliente' && (
                                            <Link
                                                to="/buscar"
                                                onClick={() => setMenuOpen(false)}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-background-dark hover:text-primary transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">search</span>
                                                Buscar Abogados
                                            </Link>
                                        )}
                                    </div>

                                    {/* Logout */}
                                    <div className="border-t border-slate-100 dark:border-surface-border py-2">
                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">logout</span>
                                            Cerrar sesión
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Login / Register buttons */
                        <>
                            <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">
                                Iniciar sesión
                            </Link>
                            <Link
                                to="/registro"
                                className="flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark"
                            >
                                Registrarse
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined">menu</span>
            </button>
        </header>
    );
}

export default Header;
