import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

const URGENCY_CONFIG = {
    normal: { label: 'Normal', badge: '' },
    alta: { label: 'Alta', badge: 'bg-orange-500/10 border-orange-500/20 text-orange-400' },
    critica: { label: 'Crítica', badge: 'bg-red-500/10 border-red-500/20 text-red-400' },
};

const STATUS_CONFIG = {
    pending: { label: 'Por revisar', dot: 'bg-yellow-400', badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    accepted: { label: 'Aceptada', dot: 'bg-green-400', badge: 'bg-green-500/10 text-green-400 border-green-500/20' },
    in_progress: { label: 'En proceso', dot: 'bg-blue-400', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    done: { label: 'Completada', dot: 'bg-green-400', badge: 'bg-green-500/10 text-green-400 border-green-500/20' },
    rejected: { label: 'Rechazada', dot: 'bg-red-400', badge: 'bg-red-500/10 text-red-400 border-red-500/20' },
};

// ─── Modal: Aceptar solicitud ──────────────────────────────────────────────
function AceptarModal({ solicitud, onClose, onAceptar }) {
    const [tarifa, setTarifa] = useState('');
    const [tipo, setTipo] = useState('total');
    const [mensaje, setMensaje] = useState('');
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!tarifa.trim()) e.tarifa = 'Indica tu tarifa.';
        if (!mensaje.trim() || mensaje.length < 20) e.mensaje = 'Mínimo 20 caracteres.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleAceptar = () => {
        if (!validate()) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setDone(true);
            const respuesta = {
                mensaje,
                tarifa: `$${tarifa} MXN ${tipo === 'total' ? 'total' : tipo === 'hora' ? '/ hora' : '/ consulta'}`,
                fecha: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }),
            };
            setTimeout(() => { onAceptar(solicitud.id, respuesta); onClose(); }, 1200);
        }, 800);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                <div className="p-6 flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-black text-white">Aceptar solicitud</h3>
                            <p className="text-sm text-slate-400 line-clamp-1">{solicitud.titulo}</p>
                        </div>
                        <button onClick={onClose} className="p-1 text-slate-500 hover:text-white">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">{solicitud.area} · {solicitud.jurisdiccion}</p>
                        <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{solicitud.descripcion}</p>
                        {(solicitud.budgetMin || solicitud.budgetMax) && (
                            <p className="text-xs text-green-400 font-semibold mt-2">
                                Presupuesto del cliente: {solicitud.budgetMin && solicitud.budgetMax
                                    ? `$${Number(solicitud.budgetMin).toLocaleString()} – $${Number(solicitud.budgetMax).toLocaleString()} MXN`
                                    : solicitud.budgetMax
                                        ? `Hasta $${Number(solicitud.budgetMax).toLocaleString()} MXN`
                                        : `Desde $${Number(solicitud.budgetMin).toLocaleString()} MXN`}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Tu tarifa <span className="text-red-400">*</span>
                        </label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                <input value={tarifa} onChange={(e) => { setTarifa(e.target.value); setErrors((p) => ({ ...p, tarifa: undefined })); }}
                                    placeholder="Ej: 8,000"
                                    className={`w-full h-11 pl-7 pr-3 rounded-lg border bg-slate-800 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${errors.tarifa ? 'border-red-500/60' : 'border-slate-700'}`} />
                            </div>
                            <select value={tipo} onChange={(e) => setTipo(e.target.value)}
                                className="h-11 px-3 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                                <option value="total">total por caso</option>
                                <option value="hora">/ hora</option>
                                <option value="consulta">/ consulta</option>
                            </select>
                        </div>
                        {errors.tarifa && <p className="text-xs text-red-400 mt-1">{errors.tarifa}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Mensaje para el cliente <span className="text-red-400">*</span>
                        </label>
                        <textarea value={mensaje} onChange={(e) => { setMensaje(e.target.value); setErrors((p) => ({ ...p, mensaje: undefined })); }}
                            rows={4}
                            placeholder="Preséntate, explica cómo abordarás el caso y cuándo puedes iniciar..."
                            className={`w-full p-3 rounded-lg border bg-slate-800 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none ${errors.mensaje ? 'border-red-500/60' : 'border-slate-700'}`} />
                        {errors.mensaje
                            ? <p className="text-xs text-red-400 mt-1">{errors.mensaje}</p>
                            : <p className="text-xs text-slate-500 mt-1">{mensaje.length}/300 caracteres</p>}
                    </div>

                    <div className="flex gap-3">
                        <button onClick={onClose} className="flex-1 py-2.5 border border-slate-700 text-slate-400 rounded-lg font-semibold text-sm hover:bg-slate-800 hover:text-white transition-colors">
                            Cancelar
                        </button>
                        <button onClick={handleAceptar} disabled={loading || done}
                            className={`flex-1 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${done ? 'bg-green-500 text-white' : loading ? 'bg-primary/60 text-white cursor-wait' : 'bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-900/20'}`}>
                            {done ? <><span className="material-symbols-outlined text-sm">check_circle</span>¡Aceptada!</>
                                : loading ? <><span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>Enviando...</>
                                    : <><span className="material-symbols-outlined text-sm">check_circle</span>Aceptar caso</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Modal: Rechazar solicitud ─────────────────────────────────────────────
function RechazarModal({ solicitud, onClose, onRechazar }) {
    const [motivo, setMotivo] = useState('');
    const [done, setDone] = useState(false);

    const MOTIVOS = [
        'No tengo disponibilidad en este momento',
        'El caso está fuera de mi área de especialización',
        'El presupuesto no se ajusta a mis honorarios',
        'Conflicto de interés',
        'Otro motivo',
    ];

    const handleRechazar = () => {
        setDone(true);
        setTimeout(() => { onRechazar(solicitud.id, motivo); onClose(); }, 1200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-md">
                <div className="p-6 flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-black text-white">Rechazar solicitud</h3>
                            <p className="text-sm text-slate-400 line-clamp-1">{solicitud.titulo}</p>
                        </div>
                        <button onClick={onClose} className="p-1 text-slate-500 hover:text-white">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Motivo del rechazo</label>
                        <div className="flex flex-col gap-2">
                            {MOTIVOS.map((m) => (
                                <button key={m} type="button" onClick={() => setMotivo(m)}
                                    className={`text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${motivo === m ? 'bg-red-500/10 border-red-500/40 text-red-300' : 'border-slate-700 text-slate-400 hover:border-slate-600 hover:text-white'}`}>
                                    {m}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={onClose} className="flex-1 py-2.5 border border-slate-700 text-slate-400 rounded-lg font-semibold text-sm hover:bg-slate-800 hover:text-white transition-colors">
                            Cancelar
                        </button>
                        <button onClick={handleRechazar} disabled={!motivo || done}
                            className={`flex-1 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${done ? 'bg-slate-700 text-slate-400' : motivo ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
                            {done ? <><span className="material-symbols-outlined text-sm">check</span>Rechazada</>
                                : <><span className="material-symbols-outlined text-sm">cancel</span>Rechazar</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function SolicitudesRecibidasAbogado() {
    const { user } = useAuth();
    const [solicitudes, setSolicitudes] = useState([]);
    const [expandida, setExpandida] = useState(null);
    const [filtro, setFiltro] = useState('Todas');
    const [modalAceptar, setModalAceptar] = useState(null);
    const [modalRechazar, setModalRechazar] = useState(null);

    const abogadoId = user?.id === 'demo-abogado-1' ? '1' : user?.id;

    const loadData = () => {
        if (abogadoId) {
            setSolicitudes(getSolicitudesByAbogado(abogadoId));
        }
    };

    useEffect(() => {
        loadData();
    }, [abogadoId]);

    const handleAceptar = (id, respuesta) => {
        updateSolicitud(id, { status: 'accepted', respuestaAbogado: respuesta });
        loadData();
    };

    const handleRechazar = (id, motivo) => {
        updateSolicitud(id, {
            status: 'rejected',
            respuestaAbogado: {
                mensaje: motivo,
                fecha: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
            }
        });
        loadData();
    };

    const pendientes = solicitudes.filter((s) => s.status === 'pending').length;

    const FILTROS = ['Todas', 'Por revisar', 'Aceptadas', 'Rechazadas'];
    const filtradas = solicitudes.filter((s) => {
        if (filtro === 'Todas') return true;
        if (filtro === 'Por revisar') return s.status === 'pending';
        if (filtro === 'Aceptadas') return s.status === 'accepted' || s.status === 'in_progress' || s.status === 'done';
        if (filtro === 'Rechazadas') return s.status === 'rejected';
        return true;
    });

    const counts = {
        Todas: solicitudes.length,
        'Por revisar': pendientes,
        Aceptadas: solicitudes.filter((s) => s.status === 'accepted' || s.status === 'in_progress' || s.status === 'done').length,
        Rechazadas: solicitudes.filter((s) => s.status === 'rejected').length,
    };

    const isAcceptedOrProgress = (st) => st === 'accepted' || st === 'in_progress' || st === 'done';

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={LAWYER_NAV.map(n => n.to === '/abogado/solicitudes' ? { ...n, badge: pendientes || undefined } : n)} subtitle="Panel del Abogado" />

            {modalAceptar && <AceptarModal solicitud={modalAceptar} onClose={() => setModalAceptar(null)} onAceptar={handleAceptar} />}
            {modalRechazar && <RechazarModal solicitud={modalRechazar} onClose={() => setModalRechazar(null)} onRechazar={handleRechazar} />}

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Solicitudes Recibidas</h1>
                            <p className="text-slate-400 mt-1">
                                Clientes que te contactaron directamente.
                                {pendientes > 0 && <span className="ml-1 text-yellow-400 font-semibold">{pendientes} sin revisar.</span>}
                            </p>
                        </div>
                        <span className="px-3 py-1.5 bg-surface-dark border border-border-dark text-slate-400 rounded-full text-xs font-bold shrink-0 self-start">
                            {solicitudes.length} solicitudes totales
                        </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Total', val: solicitudes.length, color: 'text-white', icon: 'inbox' },
                            { label: 'Por revisar', val: pendientes, color: 'text-yellow-400', icon: 'hourglass_top' },
                            { label: 'Aceptadas', val: counts.Aceptadas, color: 'text-green-400', icon: 'check_circle' },
                            { label: 'Rechazadas', val: counts.Rechazadas, color: 'text-red-400', icon: 'cancel' },
                        ].map(({ label, val, color, icon }) => (
                            <div key={label} className="bg-surface-dark rounded-xl border border-border-dark p-4 flex items-center gap-3">
                                <span className={`material-symbols-outlined ${color}`}>{icon}</span>
                                <div>
                                    <p className={`text-xl font-black ${color}`}>{val}</p>
                                    <p className="text-xs text-slate-500">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-1 bg-surface-dark border border-border-dark rounded-lg p-1 w-fit">
                        {FILTROS.map((f) => (
                            <button key={f} onClick={() => setFiltro(f)}
                                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${filtro === f ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-border-dark'}`}>
                                {f}
                                <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-black ${filtro === f ? 'bg-white/20' : 'bg-border-dark'}`}>
                                    {counts[f] ?? solicitudes.length}
                                </span>
                            </button>
                        ))}
                    </div>

                    {filtradas.length === 0 ? (
                        <div className="flex flex-col items-center py-20 gap-4 text-center">
                            <span className="material-symbols-outlined text-slate-700 text-6xl">inbox</span>
                            <p className="text-slate-400 font-bold">No hay solicitudes en esta categoría</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {filtradas.map((s) => {
                                const st = STATUS_CONFIG[s.status] || STATUS_CONFIG.pending;
                                const urg = URGENCY_CONFIG[s.urgencia] || URGENCY_CONFIG.normal;
                                const isOpen = expandida === s.id;
                                const isPending = s.status === 'pending';
                                const initials = s.clienteNombre?.[0] || 'C';

                                return (
                                    <div key={s.id} className={`rounded-xl border overflow-hidden transition-all ${isAcceptedOrProgress(s.status) ? 'bg-surface-dark border-green-500/20' :
                                        s.status === 'rejected' ? 'bg-surface-dark border-border-dark opacity-70' :
                                            'bg-surface-dark border-border-dark hover:border-primary/30'
                                        }`}>

                                        {isAcceptedOrProgress(s.status) && (
                                            <div className="px-5 py-2 bg-green-500/10 border-b border-green-500/20 flex items-center gap-2">
                                                <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                                                <span className="text-xs font-semibold text-green-400">Solicitud aceptada — caso en proceso</span>
                                            </div>
                                        )}

                                        <div className="flex items-start gap-4 p-5 cursor-pointer select-none"
                                            onClick={() => setExpandida(isOpen ? null : s.id)}>

                                            <div className="w-11 h-11 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black text-sm shrink-0">
                                                {initials}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-start gap-2 mb-1">
                                                    <h3 className="text-white font-bold text-base">{s.titulo}</h3>
                                                    {s.urgencia && s.urgencia !== 'normal' && (
                                                        <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border text-xs font-bold ${urg.badge}`}>
                                                            <span className="material-symbols-outlined text-[12px]">priority_high</span>
                                                            {urg.label}
                                                        </span>
                                                    )}
                                                    {isPending && (
                                                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold animate-pulse">
                                                            Nueva
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">person</span>
                                                        {isPending ? s.clienteNombre.split(' ')[0] + ' ' + (s.clienteNombre.split(' ')[1]?.[0] || '') + '.' : s.clienteNombre}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">category</span>
                                                        {s.area}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">location_on</span>
                                                        {s.jurisdiccion}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                                        {s.date}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-2 shrink-0">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border ${st.badge}`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                                    {st.label}
                                                </span>
                                                {(s.budgetMin || s.budgetMax) && (
                                                    <span className="text-xs font-bold text-green-400">
                                                        {s.budgetMin && s.budgetMax
                                                            ? `$${Number(s.budgetMin).toLocaleString()} – $${Number(s.budgetMax).toLocaleString()} MXN`
                                                            : s.budgetMax
                                                                ? `Hasta $${Number(s.budgetMax).toLocaleString()} MXN`
                                                                : `Desde $${Number(s.budgetMin).toLocaleString()} MXN`}
                                                    </span>
                                                )}
                                                <span className="material-symbols-outlined text-slate-600 text-lg transition-transform duration-200"
                                                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                                    expand_more
                                                </span>
                                            </div>
                                        </div>

                                        {isOpen && (
                                            <div className="border-t border-border-dark">
                                                <div className="p-5 flex flex-col gap-4">
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Descripción del caso</p>
                                                        <p className="text-sm text-slate-300 leading-relaxed">{s.descripcion}</p>
                                                    </div>

                                                    {(s.budgetMin || s.budgetMax) && (
                                                        <div>
                                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Presupuesto del cliente</p>
                                                            <p className="text-sm text-green-400 font-semibold">
                                                                {s.budgetMin && s.budgetMax
                                                                    ? `$${Number(s.budgetMin).toLocaleString()} – $${Number(s.budgetMax).toLocaleString()} MXN`
                                                                    : s.budgetMax
                                                                        ? `Hasta $${Number(s.budgetMax).toLocaleString()} MXN`
                                                                        : `Desde $${Number(s.budgetMin).toLocaleString()} MXN`}
                                                            </p>
                                                        </div>
                                                    )}

                                                    {s.respuestaAbogado && (
                                                        <div>
                                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Tu respuesta</p>
                                                            <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg flex flex-col gap-1.5">
                                                                <p className="text-sm text-slate-300 italic">"{s.respuestaAbogado.mensaje}"</p>
                                                                {s.respuestaAbogado.tarifa && <p className="text-xs text-green-400 font-semibold">Tarifa ofrecida: {s.respuestaAbogado.tarifa}</p>}
                                                                <p className="text-xs text-slate-500">{s.respuestaAbogado.fecha}</p>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {s.status === 'pending' && (
                                                        <div className="flex items-start gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                                                            <span className="material-symbols-outlined text-primary text-sm shrink-0">info</span>
                                                            <p className="text-xs text-slate-400">
                                                                Al aceptar este caso tendrás acceso al nombre completo y datos de contacto del cliente.
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="px-5 pb-5 flex flex-wrap gap-2">
                                                    {s.status === 'pending' && (
                                                        <>
                                                            <button onClick={() => setModalAceptar(s)}
                                                                className="flex items-center gap-1.5 px-5 py-2.5 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-600 shadow-lg shadow-green-900/20 transition-all">
                                                                <span className="material-symbols-outlined text-base">check_circle</span>
                                                                Aceptar caso
                                                            </button>
                                                            <button onClick={() => setModalRechazar(s)}
                                                                className="flex items-center gap-1.5 px-4 py-2.5 border border-red-500/30 text-red-400 rounded-lg text-sm font-semibold hover:bg-red-500/10 transition-colors">
                                                                <span className="material-symbols-outlined text-base">cancel</span>
                                                                Rechazar
                                                            </button>
                                                        </>
                                                    )}

                                                    {isAcceptedOrProgress(s.status) && (
                                                        <div className="flex items-center gap-2 text-green-400 text-sm font-semibold">
                                                            <span className="material-symbols-outlined text-lg">check_circle</span>
                                                            Caso aceptado — en proceso con el cliente
                                                        </div>
                                                    )}

                                                    {s.status === 'rejected' && (
                                                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                                                            <span className="material-symbols-outlined text-lg">cancel</span>
                                                            Solicitud rechazada
                                                        </div>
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
