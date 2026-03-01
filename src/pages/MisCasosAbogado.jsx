import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import { getSolicitudesByAbogado, updateSolicitud } from '../utils/store';

const LAWYER_NAV = [
    { icon: 'dashboard', label: 'Panel', to: '/abogado/dashboard' },
    { icon: 'inbox', label: 'Solicitudes', to: '/abogado/solicitudes' },
    { icon: 'folder_open', label: 'Mis Casos', to: '/abogado/casos' },
    { icon: 'chat', label: 'Mensajes', to: '/abogado/mensajes' },
    { icon: 'person', label: 'Mi Perfil', to: '/abogado/perfil' },
];

const STATUS_CONFIG = {
    activo: { label: 'Activo', dot: 'bg-blue-400', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    finalizado: { label: 'Finalizado', dot: 'bg-green-400', badge: 'bg-green-500/10 text-green-400 border-green-500/20' },
    suspendido: { label: 'Suspendido', dot: 'bg-red-400', badge: 'bg-red-500/10 text-red-400 border-red-500/20' },
};

export default function MisCasosAbogado() {
    const { user } = useAuth();
    const [casos, setCasos] = useState([]);
    const [filtro, setFiltro] = useState('Todos');
    const [expandido, setExpandido] = useState(null);
    const [notaEdit, setNotaEdit] = useState(null);
    const [notaText, setNotaText] = useState('');

    const abogadoId = user?.id === 'demo-abogado-1' ? '1' : user?.id;

    useEffect(() => {
        if (abogadoId) {
            // Un caso para el abogado es una solicitud 'accepted', 'in_progress', o 'done'
            const sols = getSolicitudesByAbogado(abogadoId);
            const filtrados = sols.filter(s => s.status === 'accepted' || s.status === 'in_progress' || s.status === 'done');
            setCasos(filtrados);
        }
    }, [abogadoId]);

    const FILTROS = ['Todos', 'Activos', 'Finalizados'];
    const visible = casos.filter((c) => {
        if (filtro === 'Activos') return c.status === 'accepted' || c.status === 'in_progress';
        if (filtro === 'Finalizados') return c.status === 'done';
        return true;
    });

    const handleMarcarFinalizado = (id) => {
        updateSolicitud(id, { status: 'done' });
        // Refresh local state without full reload
        setCasos(p => p.map(c => c.id === id ? { ...c, status: 'done' } : c));
    };

    const handleGuardarNota = (id) => {
        // Here we could persist note if store had notes field logic, for now purely visual in UI state if needed, but lets just mock local UI update
        // (En un entorno real, iría a un updateSolicitud con notas)
        setCasos((prev) => prev.map((c) => c.id === id ? { ...c, notasPanel: notaText } : c));
        setNotaEdit(null);
    };

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={LAWYER_NAV} subtitle="Panel del Abogado" />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Mis Casos</h1>
                            <p className="text-slate-400 mt-1">
                                Expedientes y clientes que aceptaste llevar en Mérida.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Total', val: casos.length, color: 'text-white', icon: 'folder_open' },
                            { label: 'Activos', val: casos.filter((c) => c.status === 'in_progress' || c.status === 'accepted').length, color: 'text-blue-400', icon: 'autorenew' },
                            { label: 'Finalizados', val: casos.filter((c) => c.status === 'done').length, color: 'text-green-400', icon: 'task_alt' },
                            { label: 'Ingresos Históricos', val: 'Consultar Cuentas', color: 'text-yellow-400', icon: 'payments' },
                        ].map(({ label, val, color, icon }, i) => (
                            <div key={i} className="bg-surface-dark rounded-xl border border-border-dark p-4 flex items-center gap-3">
                                <span className={`material-symbols-outlined ${color}`}>{icon}</span>
                                <div>
                                    <p className={`text-xl font-black ${color}`}>{val}</p>
                                    <p className="text-xs text-slate-500">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Filtros */}
                    <div className="flex gap-1 bg-surface-dark border border-border-dark rounded-lg p-1 w-fit">
                        {FILTROS.map((f) => (
                            <button key={f} onClick={() => setFiltro(f)}
                                className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${filtro === f ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-border-dark'}`}>
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Lista */}
                    {visible.length === 0 ? (
                        <div className="flex flex-col items-center py-20 gap-4 text-center">
                            <span className="material-symbols-outlined text-slate-700 text-6xl">folder_off</span>
                            <p className="text-slate-400 font-bold">No tienes expedientes en esta categoría.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {visible.map((caso) => {
                                const st = caso.status === 'done' ? STATUS_CONFIG.finalizado : STATUS_CONFIG.activo;
                                const isOpen = expandido === caso.id;

                                return (
                                    <div key={caso.id} className={`bg-surface-dark rounded-xl border overflow-hidden transition-all ${caso.status === 'done' ? 'border-green-500/20' : isOpen ? 'border-primary/30' : 'border-border-dark hover:border-primary/20'}`}>

                                        <div className="flex items-start gap-4 p-5 cursor-pointer select-none" onClick={() => setExpandido(isOpen ? null : caso.id)}>
                                            <div className={`w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center font-black text-white text-sm shrink-0`}>
                                                {caso.clienteNombre?.[0] || 'C'}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap gap-2 mb-1">
                                                    <h3 className="text-white font-bold text-base">{caso.titulo}</h3>
                                                </div>
                                                <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">person</span>
                                                        {caso.clienteNombre}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">category</span>
                                                        {caso.area}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                                        Iniciado {caso.date}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2 shrink-0">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border ${st.badge}`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                                    {st.label}
                                                </span>
                                                <span className="material-symbols-outlined text-slate-600 text-lg transition-transform duration-200"
                                                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                                    expand_more
                                                </span>
                                            </div>
                                        </div>

                                        {isOpen && (
                                            <div className="border-t border-border-dark">
                                                <div className="p-5 flex flex-col gap-5">
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Información Inicial Cliente</p>
                                                        <p className="text-sm text-slate-300 leading-relaxed">{caso.descripcion}</p>
                                                    </div>

                                                    {caso.respuestaAbogado && (
                                                        <div className="bg-background-dark rounded-lg p-4 border border-border-dark flex flex-col gap-2">
                                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Tu acuerdo de inicio</p>
                                                            <p className="text-sm text-white italic">"{caso.respuestaAbogado.mensaje}"</p>
                                                            {caso.respuestaAbogado.tarifa && <p className="text-sm font-bold text-green-400 mt-1">Tarifa: {caso.respuestaAbogado.tarifa}</p>}
                                                        </div>
                                                    )}

                                                    <div>
                                                        <div className="flex items-center justify-between mb-2">
                                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Notas del expediente (Privadas)</p>
                                                            {notaEdit !== caso.id && (
                                                                <button onClick={() => { setNotaEdit(caso.id); setNotaText(caso.notasPanel || ''); }}
                                                                    className="text-xs text-primary hover:text-blue-400 font-semibold flex items-center gap-1 transition-colors">
                                                                    <span className="material-symbols-outlined text-sm">edit</span>
                                                                    Editar
                                                                </button>
                                                            )}
                                                        </div>
                                                        {notaEdit === caso.id ? (
                                                            <div className="flex flex-col gap-2">
                                                                <textarea value={notaText} onChange={(e) => setNotaText(e.target.value)} rows={3}
                                                                    placeholder="Notas privadas solo visibles para ti..."
                                                                    className="w-full p-3 rounded-lg border border-primary/50 bg-background-dark text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                                                <div className="flex gap-2 justify-end">
                                                                    <button onClick={() => setNotaEdit(null)} className="px-3 py-1.5 text-xs border border-border-dark text-slate-400 rounded-lg hover:bg-border-dark hover:text-white transition-colors">Cancelar</button>
                                                                    <button onClick={() => handleGuardarNota(caso.id)} className="px-3 py-1.5 text-xs bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition-colors">Guardar</button>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="p-3 bg-background-dark rounded-lg border border-border-dark">
                                                                <p className="text-sm text-slate-300 leading-relaxed">{caso.notasPanel || 'Sin notas.'}</p>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-4 text-xs text-slate-500">
                                                        <span className="flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[14px]">location_on</span>
                                                            Mérida, Yucatán
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="px-5 pb-5 flex flex-wrap gap-2">
                                                    <Link to="/abogado/mensajes"
                                                        className="flex items-center gap-1.5 px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
                                                        <span className="material-symbols-outlined text-base">chat</span>
                                                        Chatear con cliente
                                                    </Link>
                                                    {caso.status !== 'done' && (
                                                        <button onClick={() => handleMarcarFinalizado(caso.id)} className="flex items-center gap-1.5 px-4 py-2.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-sm font-bold hover:bg-green-500/20 transition-colors ml-auto">
                                                            <span className="material-symbols-outlined text-base">task_alt</span>
                                                            Marcar como finalizado
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
