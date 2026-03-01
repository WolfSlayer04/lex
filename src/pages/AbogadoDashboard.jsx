import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import { getSolicitudesByAbogado, getMensajesByAbogado } from '../utils/store';

const LAWYER_NAV = [
    { icon: 'dashboard', label: 'Panel', to: '/abogado/dashboard' },
    { icon: 'inbox', label: 'Solicitudes', to: '/abogado/solicitudes' },
    { icon: 'folder_open', label: 'Mis Casos', to: '/abogado/casos' },
    { icon: 'chat', label: 'Mensajes', to: '/abogado/mensajes' },
    { icon: 'person', label: 'Mi Perfil', to: '/abogado/perfil' },
];

const CASO_STATUS = {
    activo: { label: 'En proceso', cls: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    audiencia: { label: 'Audiencia', cls: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
    espera: { label: 'En espera', cls: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
    finalizado: { label: 'Finalizado', cls: 'bg-green-500/10 text-green-400 border-green-500/20' },
};

export default function AbogadoDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [available, setAvailable] = useState(true);
    const [solicitudes, setSolicitudes] = useState([]);
    const [conversaciones, setConversaciones] = useState([]);

    const abogadoId = user?.id === 'demo-abogado-1' ? '1' : user?.id;

    useEffect(() => {
        if (abogadoId) {
            setSolicitudes(getSolicitudesByAbogado(abogadoId));
            setConversaciones(getMensajesByAbogado(abogadoId));
        }
    }, [abogadoId]);

    const firstName = user?.name?.split(' ')[0] || 'Abogado';

    const timeGreet = () => {
        const h = new Date().getHours();
        if (h < 12) return 'Buenos días';
        if (h < 19) return 'Buenas tardes';
        return 'Buenas noches';
    };

    const pendientesCount = solicitudes.filter(s => s.status === 'pending').length;
    const activos = solicitudes.filter(s => s.status === 'in_progress' || s.status === 'accepted' || s.status === 'done');
    const solicitudesPendientesArray = solicitudes.filter(s => s.status === 'pending').slice(0, 3);
    const unreadMsgs = conversaciones.reduce((acc, c) => acc + (c.unreadAbogado || 0), 0);

    const STATS = [
        { icon: 'star', iconBg: 'bg-orange-500/20', iconColor: 'text-orange-400', value: '4.8/5.0', label: 'Calificación', trend: '+0.2' },
        { icon: 'inbox', iconBg: 'bg-yellow-500/20', iconColor: 'text-yellow-400', value: pendientesCount.toString(), label: 'Por revisar', trend: '' },
        { icon: 'folder_open', iconBg: 'bg-purple-500/20', iconColor: 'text-purple-400', value: activos.length.toString(), label: 'Casos Activos', trend: '' },
        { icon: 'schedule_send', iconBg: 'bg-teal-500/20', iconColor: 'text-teal-400', value: '98%', label: 'Resp. Rápida', trend: '' },
    ];

    const isAcceptedOrProgress = (st) => st === 'accepted' || st === 'in_progress';

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar
                navItems={LAWYER_NAV.map(n => {
                    if (n.to === '/abogado/solicitudes') return { ...n, badge: pendientesCount || undefined };
                    if (n.to === '/abogado/mensajes') return { ...n, badge: unreadMsgs || undefined };
                    return n;
                })}
                subtitle="Panel del Abogado"
            />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md border-b border-border-dark py-4 px-6 lg:px-8 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">
                            {timeGreet()}, {firstName} 👋
                        </h2>
                        <p className="text-sm text-slate-400 mt-1">Mérida, Yucatán</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-3 bg-surface-dark border border-border-dark px-4 py-2 rounded-full">
                            <div className="relative">
                                <span className={`absolute inset-0 rounded-full animate-ping opacity-75 ${available ? 'bg-green-400' : 'bg-slate-400'}`}></span>
                                <span className={`relative block w-2.5 h-2.5 rounded-full ${available ? 'bg-green-400' : 'bg-slate-500'}`}></span>
                            </div>
                            <span className="text-sm font-semibold text-slate-300">
                                {available ? 'Aceptando casos' : 'No disponible'}
                            </span>
                            <button onClick={() => setAvailable(!available)}
                                className="ml-2 text-xs font-bold text-primary hover:text-blue-400 transition-colors">
                                Cambiar
                            </button>
                        </div>
                    </div>
                </header>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {STATS.map((stat, i) => (
                            <div key={i} className="bg-surface-dark border border-border-dark rounded-2xl p-5 hover:border-primary/30 transition-colors group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.iconBg}`}>
                                        <span className={`material-symbols-outlined text-2xl ${stat.iconColor}`}>{stat.icon}</span>
                                    </div>
                                    {stat.trend && (
                                        <span className="flex items-center gap-0.5 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                                            {stat.trend}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-3xl font-black text-white group-hover:text-primary transition-colors">{stat.value}</h3>
                                <p className="text-sm font-medium text-slate-400 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Solicitudes Pendientes (Col Izquierda) */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">inbox</span>
                                    Nuevas Solicitudes
                                </h3>
                                <Link to="/abogado/solicitudes" className="text-sm font-semibold text-primary hover:text-blue-400 transition-colors">
                                    Ver todas ({pendientesCount})
                                </Link>
                            </div>

                            {solicitudesPendientesArray.length === 0 ? (
                                <div className="bg-surface-dark border border-border-dark rounded-2xl p-8 text-center">
                                    <span className="material-symbols-outlined text-4xl text-slate-600 mb-3">task</span>
                                    <p className="text-slate-400 font-medium">No tienes solicitudes nuevas.</p>
                                </div>
                            ) : (
                                <div className="grid gap-4">
                                    {solicitudesPendientesArray.map((sol) => (
                                        <div key={sol.id} className="bg-surface-dark border border-border-dark hover:border-primary/40 rounded-2xl p-5 transition-all group">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-black text-white shrink-0 shadow-lg">
                                                    {sol.clienteNombre?.[0] || 'C'}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between gap-2 mb-1">
                                                        <h4 className="text-base font-bold text-white truncate group-hover:text-primary transition-colors">{sol.titulo}</h4>
                                                        <span className="text-xs font-medium text-slate-500 shrink-0">{sol.date}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                                                        <span className="font-semibold text-slate-300">{sol.clienteNombre}</span>
                                                        <span>•</span>
                                                        <span className="flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[14px]">category</span>
                                                            {sol.area}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">{sol.descripcion}</p>
                                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                                        <div className="flex items-center gap-2">
                                                            {sol.budgetMax && (
                                                                <span className="px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-md text-xs font-bold">
                                                                    Hasta ${Number(sol.budgetMax).toLocaleString()}
                                                                </span>
                                                            )}
                                                            {sol.urgencia && sol.urgencia !== 'normal' && (
                                                                <span className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-md text-xs font-bold flex items-center gap-1">
                                                                    <span className="material-symbols-outlined text-[12px]">priority_high</span> Urgente
                                                                </span>
                                                            )}
                                                        </div>
                                                        <Link to="/abogado/solicitudes" className="px-4 py-2 bg-primary hover:bg-blue-700 text-white text-sm font-bold rounded-lg shadow-sm transition-colors">
                                                            Revisar caso
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Casos Activos Recientes */}
                            <div className="flex items-center justify-between mt-10 mb-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-purple-400">folder_open</span>
                                    Casos Activos
                                </h3>
                                <Link to="/abogado/casos" className="text-sm font-semibold text-primary hover:text-blue-400 transition-colors">
                                    Ir a expedientes
                                </Link>
                            </div>

                            <div className="bg-surface-dark border border-border-dark rounded-2xl overflow-hidden">
                                {activos.length === 0 ? (
                                    <div className="p-8 text-center text-slate-400">
                                        No hay casos en proceso activo.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-border-dark">
                                        {activos.slice(0, 3).map((caso) => {
                                            const statusConfig = caso.status === 'done' ? CASO_STATUS.finalizado : CASO_STATUS.activo;
                                            return (
                                                <div key={caso.id} className="p-4 hover:bg-slate-800/50 transition-colors flex items-center justify-between gap-4">
                                                    <div>
                                                        <h4 className="text-sm font-bold text-white mb-1">{caso.titulo}</h4>
                                                        <div className="flex items-center gap-3 text-xs text-slate-400">
                                                            <span className="flex items-center gap-1">
                                                                <span className="material-symbols-outlined text-[14px]">person</span>
                                                                {caso.clienteNombre}
                                                            </span>
                                                            <span>•</span>
                                                            <span>{caso.area}</span>
                                                        </div>
                                                    </div>
                                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.cls}`}>
                                                        {statusConfig.label}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Columna Derecha (Conversaciones Recientes) */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-green-400">receipt_long</span>
                                Mensajes Recientes
                            </h3>

                            <div className="bg-surface-dark border border-border-dark rounded-2xl p-4">
                                {conversaciones.length === 0 ? (
                                    <p className="text-sm text-slate-400 text-center py-4">No hay mensajes recientes.</p>
                                ) : (
                                    <div className="space-y-4">
                                        {conversaciones.slice(0, 4).map((conv) => {
                                            const unread = conv.unreadAbogado > 0;
                                            const lastMsg = conv.messages[conv.messages.length - 1];
                                            return (
                                                <Link to="/abogado/mensajes" key={conv.id} className="flex gap-3 items-start group">
                                                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold shrink-0">
                                                        {conv.clienteNombre?.[0] || 'C'}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex justify-between items-center mb-0.5">
                                                            <p className={`text-sm font-bold truncate ${unread ? 'text-white' : 'text-slate-300'} group-hover:text-primary transition-colors`}>
                                                                {conv.clienteNombre}
                                                            </p>
                                                            {unread && <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>}
                                                        </div>
                                                        <p className={`text-xs truncate ${unread ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>
                                                            {lastMsg ? lastMsg.text : 'Sin mensajes'}
                                                        </p>
                                                        <p className="text-[10px] text-slate-500 mt-1">{conv.casoTitulo}</p>
                                                    </div>
                                                </Link>
                                            )
                                        })}
                                    </div>
                                )}

                                <Link to="/abogado/mensajes" className="w-full mt-4 py-2 flex items-center justify-center gap-2 text-sm font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                                    Ver todos los mensajes
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
