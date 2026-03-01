import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import { getSolicitudesByCliente, getMensajesByCliente } from '../utils/store';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes' },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

const STATUS_CONFIG = {
    pending: { label: 'Esperando respuesta', cls: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', dot: 'bg-yellow-400' },
    in_progress: { label: 'En Proceso', cls: 'bg-blue-500/10 text-blue-400 border-blue-500/20', dot: 'bg-blue-400' },
    accepted: { label: 'Aceptada', cls: 'bg-green-500/10 text-green-400 border-green-500/20', dot: 'bg-green-400' },
    done: { label: 'Completado', cls: 'bg-green-500/10 text-green-400 border-green-500/20', dot: 'bg-green-400' },
    rejected: { label: 'Rechazada', cls: 'bg-red-500/10 text-red-400 border-red-500/20', dot: 'bg-red-400' },
};

const AGENDAR_PASOS = [
    { n: 1, icon: 'search', label: 'Busca un abogado', desc: 'Filtra por área legal y disponibilidad en Mérida', to: '/buscar' },
    { n: 2, icon: 'description', label: 'Describe tu caso', desc: 'Completa el formulario con los detalles de tu situación', to: null },
    { n: 3, icon: 'person', label: 'Abogado te responde', desc: 'El abogado acepta o solicita más información', to: null },
    { n: 4, icon: 'gavel', label: 'Inician el proceso legal', desc: 'Firman acuerdo y comienzan con tu caso', to: null },
];

export default function ClienteDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const firstName = user?.name?.split(' ')[0] || 'Cliente';

    const [solicitudes, setSolicitudes] = useState([]);
    const [conversaciones, setConversaciones] = useState([]);

    useEffect(() => {
        if (user) {
            setSolicitudes(getSolicitudesByCliente(user.id));
            setConversaciones(getMensajesByCliente(user.id));
        }
    }, [user]);

    const unreadMsgs = conversaciones.reduce((acc, c) => acc + (c.unreadCliente || 0), 0);
    const solicitudesRecientes = solicitudes.slice(0, 3);
    const hasCasosActivos = solicitudes.some(s => s.status === 'in_progress' || s.status === 'accepted');

    const timeGreet = () => {
        const h = new Date().getHours();
        if (h < 12) return 'Buenos días';
        if (h < 19) return 'Buenas tardes';
        return 'Buenas noches';
    };

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100 font-sans">
            <DashboardSidebar
                navItems={CLIENT_NAV.map(n => n.to === '/cliente/mensajes' ? { ...n, badge: unreadMsgs || undefined } : n)}
                subtitle="Portal del Cliente"
            />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-hidden flex flex-col">
                <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md border-b border-border-dark py-4 px-6 lg:px-8 flex items-center justify-between shadow-sm">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            {timeGreet()}, {firstName}
                        </h2>
                        <p className="text-sm text-slate-400 mt-1">Mérida, Yucatán</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    {/* Welcome Banner */}
                    <div className="bg-gradient-to-r from-primary to-blue-800 rounded-2xl p-6 lg:p-8 relative overflow-hidden shadow-2xl shadow-primary/20">
                        {/* Decoración abstracta */}
                        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-48 h-48 bg-blue-400/20 rounded-full blur-2xl"></div>

                        <div className="relative z-10 max-w-2xl">
                            <h1 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-3">
                                Resuelve tus asuntos legales <br className="hidden sm:block" />
                                sin complicaciones.
                            </h1>
                            <p className="text-blue-100 text-base mb-8 max-w-xl">
                                LexConecta te ayuda a encontrar a los mejores especialistas en Mérida. Desde asesorías rápidas hasta representación completa.
                            </p>
                            <Link to="/buscar" className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-lg">
                                <span className="material-symbols-outlined font-bold">search</span>
                                Buscar Abogado Ahora
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Columna Izquierda (Actividad) */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Mis Solicitudes Recientes */}
                            <section>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        <span className="material-symbols-outlined text-purple-400">description</span>
                                        Mis solicitudes recientes
                                    </h3>
                                    <Link to="/cliente/solicitudes" className="text-sm font-semibold text-primary hover:text-blue-400 transition-colors">
                                        Ver historial completo
                                    </Link>
                                </div>

                                {solicitudesRecientes.length === 0 ? (
                                    <div className="bg-surface-dark border border-border-dark rounded-2xl p-8 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                                            <span className="material-symbols-outlined text-3xl text-slate-500">task</span>
                                        </div>
                                        <p className="text-slate-300 font-bold mb-1">Aún no tienes solicitudes activas</p>
                                        <p className="text-slate-500 text-sm mb-5">Encuentra al abogado ideal y envíale los detalles de tu caso.</p>
                                        <Link to="/buscar" className="px-5 py-2.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 font-bold rounded-lg transition-colors text-sm">
                                            Explorar Abogados
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        {solicitudesRecientes.map((sol) => {
                                            const st = STATUS_CONFIG[sol.status] || STATUS_CONFIG.pending;
                                            return (
                                                <div key={sol.id} className="group bg-surface-dark border border-border-dark rounded-xl p-4 hover:border-primary/40 transition-all flex items-center gap-4 cursor-pointer" onClick={() => navigate('/cliente/solicitudes')}>
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 text-primary shrink-0`}>
                                                        <span className="material-symbols-outlined">folder</span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between gap-2 mb-1">
                                                            <h4 className="text-base font-bold text-white truncate group-hover:text-primary transition-colors">{sol.titulo}</h4>
                                                            <span className="text-xs text-slate-500 shrink-0">{sol.date}</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 text-sm">
                                                            <span className="text-slate-400">{sol.abogadoNombre}</span>
                                                            <span className="text-slate-600 font-black">·</span>
                                                            <span className="text-slate-500 truncate">{sol.area}</span>
                                                        </div>
                                                    </div>
                                                    <div className="hidden sm:flex shrink-0 px-3 py-1.5 rounded-lg border flex-col items-end gap-1 bg-background-dark border-border-dark">
                                                        <span className={`flex items-center gap-1.5 text-xs font-bold ${st.cls.split(' ')[1]}`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`}></span>
                                                            {st.label}
                                                        </span>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </section>

                            {/* Pasos / Ayuda si no tiene casos activos */}
                            {!hasCasosActivos && (
                                <section className="bg-slate-800/40 rounded-2xl p-6 border border-slate-700/50">
                                    <h3 className="text-lg font-bold text-white mb-6">¿Cómo funciona LexConecta?</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {AGENDAR_PASOS.map((paso) => (
                                            <div key={paso.n} className="flex flex-col">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-black text-sm shrink-0">
                                                        {paso.n}
                                                    </div>
                                                    <span className="material-symbols-outlined text-slate-400">{paso.icon}</span>
                                                </div>
                                                <h4 className="text-sm font-bold text-white mb-1">{paso.label}</h4>
                                                <p className="text-xs text-slate-400 leading-relaxed">{paso.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Columna Derecha (Alertas y Resumen) */}
                        <div className="space-y-6">

                            {/* Notificaciones / Mensajes */}
                            <section className="bg-surface-dark border border-border-dark rounded-2xl p-5">
                                <Link to="/cliente/mensajes" className="flex items-center justify-between group mb-4">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        <span className="material-symbols-outlined text-green-400">forum</span>
                                        Mensajes
                                    </h3>
                                    <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">arrow_forward</span>
                                </Link>

                                {conversaciones.length === 0 ? (
                                    <p className="text-sm text-slate-400">Sin mensajes recientes.</p>
                                ) : (
                                    <div className="space-y-3">
                                        {conversaciones.slice(0, 3).map((msg) => {
                                            const unread = msg.unreadCliente > 0;
                                            const last = msg.messages[msg.messages.length - 1];
                                            return (
                                                <Link to="/cliente/mensajes" key={msg.id} className="flex items-start gap-3 group">
                                                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                                                        <span className="material-symbols-outlined text-slate-300 text-sm">person</span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex justify-between items-start">
                                                            <p className={`text-sm font-bold truncate ${unread ? 'text-white' : 'text-slate-300'} group-hover:text-primary transition-colors`}>
                                                                {msg.abogadoNombre}
                                                            </p>
                                                            {unread && <span className="w-2 h-2 mt-1.5 bg-primary rounded-full shrink-0"></span>}
                                                        </div>
                                                        <p className={`text-xs truncate ${unread ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>
                                                            {last ? last.text : '...'}
                                                        </p>
                                                    </div>
                                                </Link>
                                            )
                                        })}
                                    </div>
                                )}
                            </section>

                            {/* Promo App */}
                            <section className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 text-center">
                                <span className="material-symbols-outlined text-5xl text-blue-400 mb-3 block">smartphone</span>
                                <h4 className="text-lg font-bold text-white mb-2">Lleva tus casos contigo</h4>
                                <p className="text-sm text-slate-400 mb-5">Descarga la app de LexConecta y recibe notificaciones en tiempo real.</p>
                                <button className="w-full py-2.5 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition-colors pointer-events-none">
                                    Próximamente
                                </button>
                            </section>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
