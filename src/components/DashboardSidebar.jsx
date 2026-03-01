import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Sidebar de navegación para los dashboards.
 * @param {Array} navItems - Lista de items de navegación [{ icon, label, to, badge }]
 * @param {string} subtitle - Subtítulo bajo el logo (ej. "Panel del Cliente")
 */
export default function DashboardSidebar({ navItems = [], subtitle = 'Panel del Cliente' }) {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const initials = user
        ? `${user.name?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase()
        : '';

    return (
        <>
            {/* ── SIDEBAR DESKTOP ── */}
            <aside className="hidden lg:flex w-72 flex-col bg-background-dark border-r border-border-dark h-screen fixed left-0 top-0 overflow-y-auto z-40">
                <div className="p-6 flex flex-col h-full justify-between">
                    <div className="flex flex-col gap-8">
                        {/* User / Brand summary */}
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white text-base font-black border-2 border-primary shrink-0">
                                {initials || <span className="material-symbols-outlined text-xl">person</span>}
                            </div>
                            <div className="flex flex-col min-w-0">
                                <h1 className="text-slate-100 text-base font-bold leading-tight truncate">
                                    {user?.name} {user?.lastname}
                                </h1>
                                <p className="text-text-muted text-xs font-normal">{subtitle}</p>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <nav className="flex flex-col gap-1.5">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.to;
                                return (
                                    <Link
                                        key={item.to}
                                        to={item.to}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                ? 'bg-primary/20 text-primary border border-primary/20'
                                                : 'text-text-muted hover:bg-surface-dark hover:text-slate-100'
                                            }`}
                                    >
                                        <span
                                            className="material-symbols-outlined flex-shrink-0"
                                            style={{ fontSize: '22px' }}
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="text-sm font-medium flex-1">{item.label}</span>
                                        {item.badge && (
                                            <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg h-12 px-4 bg-surface-dark text-text-muted hover:text-slate-100 hover:bg-border-dark transition-colors text-sm font-bold"
                    >
                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>logout</span>
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* ── TOPBAR MOBILE ── */}
            <div className="lg:hidden flex items-center justify-between p-4 border-b border-border-dark bg-background-dark sticky top-0 z-20">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-sm font-black border border-primary shrink-0">
                        {initials}
                    </div>
                    <span className="text-slate-100 font-bold text-lg">LexConecta</span>
                </div>
                <button className="text-slate-100">
                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>menu</span>
                </button>
            </div>
        </>
    );
}
