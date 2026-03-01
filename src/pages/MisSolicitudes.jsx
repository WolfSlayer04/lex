import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import { getSolicitudesByCliente, deleteSolicitud } from '../utils/store';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes' },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

// ─── Status config ─────────────────────────────────────────────────────────
const STATUS_CONFIG = {
    pending: { label: 'Esperando respuesta', dot: 'bg-yellow-400', badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', icon: 'hourglass_top' },
    accepted: { label: 'Aceptada', dot: 'bg-primary', badge: 'bg-primary/10 text-primary border-primary/20', icon: 'check_circle' },
    in_progress: { label: 'En Proceso', dot: 'bg-blue-400', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20', icon: 'autorenew' },
    rejected: { label: 'Rechazada', dot: 'bg-red-400', badge: 'bg-red-500/10 text-red-400 border-red-500/20', icon: 'cancel' },
    done: { label: 'Completada', dot: 'bg-green-400', badge: 'bg-green-500/10 text-green-400 border-green-500/20', icon: 'task_alt' },
};

const URGENCY_BADGE = {
    normal: '',
    alta: 'text-orange-400',
    critica: 'text-red-400',
};

const FILTERS = ['Todas', 'Esperando', 'En Proceso', 'Completada', 'Rechazada'];

// ─── Review Modal ──────────────────────────────────────────────────────────
function ReviewModal({ solicitud, onClose, onSave }) {
    const [stars, setStars] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState('');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        if (stars === 0) return;
        setSaved(true);
        setTimeout(() => { onSave({ stars, comment }); onClose(); }, 1200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-2xl w-full max-w-md">
                <div className="p-6 flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-black text-white">Calificar al Abogado</h3>
                            <p className="text-sm text-slate-400 mt-0.5">{solicitud.titulo}</p>
                        </div>
                        <button onClick={onClose} className="p-1 text-slate-500 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    {solicitud.abogadoNombre && (
                        <div className="flex items-center gap-3 p-3 bg-background-dark rounded-lg border border-border-dark">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center font-black text-sm">
                                {solicitud.abogadoNombre.split(' ').slice(-1)[0][0]}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">{solicitud.abogadoNombre}</p>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col items-center gap-3">
                        <p className="text-sm text-slate-300 font-medium">¿Cómo calificarías el servicio?</p>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <button key={i} type="button"
                                    onMouseEnter={() => setHover(i)}
                                    onMouseLeave={() => setHover(0)}
                                    onClick={() => setStars(i)}
                                    className="transition-transform hover:scale-110"
                                >
                                    <span className={`material-symbols-outlined text-4xl transition-colors ${(hover || stars) >= i ? 'text-yellow-400' : 'text-slate-700'}`}
                                        style={{ fontVariationSettings: `'FILL' ${(hover || stars) >= i ? 1 : 0}` }}>
                                        star
                                    </span>
                                </button>
                            ))}
                        </div>
                        {stars > 0 && (
                            <p className="text-xs text-yellow-400 font-semibold">
                                {['', 'Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente'][stars]}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Comentario (opcional)</label>
                        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3}
                            placeholder="Comparte tu experiencia..."
                            className="w-full p-3 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none" />
                    </div>

                    <div className="flex gap-3">
                        <button onClick={onClose} className="flex-1 py-2.5 border border-border-dark text-slate-400 rounded-lg font-semibold text-sm hover:bg-border-dark hover:text-white transition-colors">
                            Cancelar
                        </button>
                        <button onClick={handleSave} disabled={stars === 0 || saved}
                            className={`flex-1 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${saved ? 'bg-green-500 text-white' : stars > 0 ? 'bg-primary text-white hover:bg-blue-700' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
                            {saved
                                ? <><span className="material-symbols-outlined text-sm">check_circle</span>¡Gracias!</>
                                : <><span className="material-symbols-outlined text-sm">star</span>Publicar reseña</>
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Contact Modal ─────────────────────────────────────────────────────────
function ContactModal({ solicitud, onClose }) {
    const [msg, setMsg] = useState('');
    const [sent, setSent] = useState(false);

    const handleSend = () => {
        if (!msg.trim()) return;
        setSent(true);
        setTimeout(onClose, 1400);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-surface-dark rounded-2xl border border-border-dark shadow-2xl w-full max-w-md">
                <div className="p-6 flex flex-col gap-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-black text-white">Mensaje al Abogado</h3>
                            <p className="text-sm text-slate-400 mt-0.5">{solicitud.abogadoNombre}</p>
                        </div>
                        <button onClick={onClose} className="p-1 text-slate-500 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-background-dark rounded-lg border border-border-dark">
                        <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black text-sm">
                            {solicitud.abogadoNombre?.split(' ').slice(-1)[0][0] || 'A'}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">{solicitud.abogadoNombre}</p>
                            <p className="text-xs text-green-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />Disponible
                            </p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Mensaje <span className="text-red-400">*</span></label>
                        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4}
                            placeholder={`Hola ${solicitud.abogadoNombre?.split(' ')[0] || 'Abogado'}, tengo una consulta sobre...`}
                            className="w-full p-3 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none" />
                        <p className="text-xs text-slate-500 mt-1">Caso: {solicitud.titulo}</p>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={onClose} className="flex-1 py-2.5 border border-border-dark text-slate-400 rounded-lg font-semibold text-sm hover:bg-border-dark hover:text-white transition-colors">
                            Cancelar
                        </button>
                        <button onClick={handleSend} disabled={!msg.trim() || sent}
                            className={`flex-1 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors ${sent ? 'bg-green-500 text-white' : msg.trim() ? 'bg-primary text-white hover:bg-blue-700' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
                            {sent
                                ? <><span className="material-symbols-outlined text-sm">check_circle</span>¡Enviado!</>
                                : <><span className="material-symbols-outlined text-sm">send</span>Enviar</>
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Delete Row ────────────────────────────────────────────────────────────
function DeleteRow({ solicitud, onConfirm, onCancel }) {
    return (
        <div className="border-t border-red-500/20 bg-red-500/5 px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="material-symbols-outlined text-red-400 text-xl shrink-0">warning</span>
            <p className="text-sm text-slate-300 flex-1">
                ¿Eliminar <span className="text-white font-semibold">"{solicitud.titulo}"</span>? Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-2 shrink-0">
                <button onClick={onCancel} className="px-4 py-2 border border-border-dark text-slate-400 rounded-lg text-xs font-semibold hover:bg-border-dark hover:text-white transition-colors">
                    Cancelar
                </button>
                <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded-lg text-xs font-bold hover:bg-red-600 transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">delete</span>
                    Eliminar
                </button>
            </div>
        </div>
    );
}

// ─── Respuesta del abogado (sección expandida) ─────────────────────────────
function RespuestaAbogado({ solicitud }) {
    const { status, respuestaAbogado, abogadoNombre } = solicitud;

    if (status === 'pending') {
        return (
            <div className="flex items-start gap-3 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
                <span className="material-symbols-outlined text-yellow-400 text-xl shrink-0 animate-pulse">hourglass_top</span>
                <div>
                    <p className="text-sm font-semibold text-yellow-400">Esperando respuesta</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                        Tu solicitud fue enviada a <span className="text-white font-medium">{abogadoNombre}</span>. Te notificaremos cuando responda.
                    </p>
                </div>
            </div>
        );
    }

    if (status === 'rejected') {
        return (
            <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/20 rounded-lg">
                    <span className="material-symbols-outlined text-red-400 text-xl shrink-0">cancel</span>
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-red-400">Solicitud rechazada por {abogadoNombre}</p>
                        {respuestaAbogado?.mensaje && (
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed italic">"{respuestaAbogado.mensaje}"</p>
                        )}
                        <p className="text-xs text-slate-500 mt-1">{respuestaAbogado?.fecha}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <span className="material-symbols-outlined text-primary text-base">info</span>
                    <p className="text-xs text-slate-300">Puedes buscar otro abogado para este caso.</p>
                    <Link to="/buscar" className="ml-auto text-xs text-primary font-semibold hover:text-blue-400 transition-colors flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-sm">search</span>
                        Buscar abogado
                    </Link>
                </div>
            </div>
        );
    }

    if ((status === 'in_progress' || status === 'accepted') && respuestaAbogado) {
        return (
            <div className="flex items-start gap-3 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <div className="w-9 h-9 rounded-full bg-primary/20 text-primary flex items-center justify-center font-black text-sm shrink-0">
                    {abogadoNombre?.split(' ').slice(-1)[0][0] || 'A'}
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <p className="text-sm font-semibold text-white">{abogadoNombre}</p>
                        <span className="text-xs text-slate-500">{respuestaAbogado.fecha}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">"{respuestaAbogado.mensaje}"</p>
                    {respuestaAbogado.tarifa && (
                        <p className="text-xs text-green-400 font-semibold mt-2 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">payments</span>
                            Tarifa acordada: {respuestaAbogado.tarifa}
                        </p>
                    )}
                </div>
            </div>
        );
    }

    if (status === 'done' && respuestaAbogado) {
        return (
            <div className="flex items-start gap-3 p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
                <span className="material-symbols-outlined text-green-400 text-xl shrink-0">task_alt</span>
                <div>
                    <p className="text-sm font-semibold text-green-400">Caso completado</p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">"{respuestaAbogado.mensaje}"</p>
                    {respuestaAbogado.tarifa && (
                        <p className="text-xs text-slate-400 mt-1">Costo final: {respuestaAbogado.tarifa}</p>
                    )}
                </div>
            </div>
        );
    }

    return null;
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function MisSolicitudes() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [solicitudes, setSolicitudes] = useState([]);
    const [filter, setFilter] = useState('Todas');
    const [search, setSearch] = useState('');
    const [expanded, setExpanded] = useState(null);

    const [reviewTarget, setReviewTarget] = useState(null);
    const [contactTarget, setContactTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const loadData = () => {
        if (user) {
            setSolicitudes(getSolicitudesByCliente(user.id));
        }
    };

    useEffect(() => {
        loadData();
    }, [user]);

    const handleDelete = (id) => {
        deleteSolicitud(id);
        loadData();
        setDeleteTarget(null);
        setExpanded(null);
    };

    // Filtrado
    const filterMatch = (s) => {
        if (filter === 'Todas') return true;
        if (filter === 'Esperando') return s.status === 'pending';
        if (filter === 'En Proceso') return s.status === 'in_progress' || s.status === 'accepted';
        if (filter === 'Completada') return s.status === 'done';
        if (filter === 'Rechazada') return s.status === 'rejected';
        return true;
    };

    const visible = solicitudes.filter((s) => {
        const matchF = filterMatch(s);
        const matchS = !search
            || s.titulo.toLowerCase().includes(search.toLowerCase())
            || s.area.toLowerCase().includes(search.toLowerCase())
            || s.abogadoNombre?.toLowerCase().includes(search.toLowerCase());
        return matchF && matchS;
    });

    const counts = {
        Todas: solicitudes.length,
        Esperando: solicitudes.filter((s) => s.status === 'pending').length,
        'En Proceso': solicitudes.filter((s) => s.status === 'in_progress' || s.status === 'accepted').length,
        Completada: solicitudes.filter((s) => s.status === 'done').length,
        Rechazada: solicitudes.filter((s) => s.status === 'rejected').length,
    };

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            {reviewTarget && <ReviewModal solicitud={reviewTarget} onClose={() => setReviewTarget(null)} onSave={() => { }} />}
            {contactTarget && <ContactModal solicitud={contactTarget} onClose={() => setContactTarget(null)} />}

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Mis Solicitudes</h1>
                            <p className="text-slate-400 mt-1">
                                Solicitudes que has enviado a abogados · {solicitudes.length} total
                            </p>
                        </div>
                        <Link to="/buscar"
                            className="flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg shadow-blue-900/20 transition-all text-sm shrink-0">
                            <span className="material-symbols-outlined text-lg">add_circle</span>
                            Nueva Solicitud
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Total', val: solicitudes.length, color: 'text-white', icon: 'description' },
                            { label: 'Esperando', val: counts.Esperando, color: 'text-yellow-400', icon: 'hourglass_top' },
                            { label: 'En Proceso', val: counts['En Proceso'], color: 'text-blue-400', icon: 'autorenew' },
                            { label: 'Completadas', val: counts.Completada, color: 'text-green-400', icon: 'task_alt' },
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

                    {/* Search + Filter */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-lg">search</span>
                            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por título, área o abogado..."
                                className="w-full h-11 pl-10 pr-4 rounded-lg border border-border-dark bg-surface-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" />
                        </div>
                        <div className="flex gap-1 bg-surface-dark border border-border-dark rounded-lg p-1 overflow-x-auto">
                            {FILTERS.map((f) => (
                                <button key={f} onClick={() => setFilter(f)}
                                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${filter === f ? 'bg-primary text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-border-dark'}`}>
                                    {f}
                                    <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-black ${filter === f ? 'bg-white/20' : 'bg-border-dark'}`}>
                                        {counts[f] ?? solicitudes.length}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* List */}
                    {visible.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                            <span className="material-symbols-outlined text-slate-700 text-6xl">description</span>
                            <h3 className="text-lg font-bold text-slate-400">No se encontraron solicitudes</h3>
                            <p className="text-sm text-slate-600">{search ? 'Intenta con otro término.' : 'Comienza buscando un abogado.'}</p>
                            <Link to="/buscar" className="mt-2 px-5 py-2.5 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition-colors text-sm flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">search</span>
                                Buscar abogado
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {visible.map((s) => {
                                const st = STATUS_CONFIG[s.status] || STATUS_CONFIG.pending;
                                const isOpen = expanded === s.id;
                                const isDelete = deleteTarget === s.id;

                                return (
                                    <div key={s.id} className={`bg-surface-dark rounded-xl border transition-all overflow-hidden ${s.status === 'rejected' ? 'border-red-500/20 opacity-80' :
                                        isOpen ? 'border-primary/30' : 'border-border-dark hover:border-primary/20'
                                        }`}>

                                        {/* Card header */}
                                        <div className="flex items-start gap-4 p-5 cursor-pointer select-none"
                                            onClick={() => setExpanded(isOpen ? null : s.id)}>

                                            <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${s.status === 'done' ? 'bg-green-500/10 text-green-400' :
                                                s.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                                                    s.status === 'in_progress' ? 'bg-blue-500/10 text-blue-400' :
                                                        'bg-primary/10 text-primary'
                                                }`}>
                                                <span className="material-symbols-outlined text-xl">gavel</span>
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-start gap-2 mb-1">
                                                    <h3 className="text-white font-bold text-base">{s.titulo}</h3>
                                                    {s.urgencia && s.urgencia !== 'normal' && (
                                                        <span className={`text-xs font-bold ${URGENCY_BADGE[s.urgencia]} flex items-center gap-0.5`}>
                                                            <span className="material-symbols-outlined text-[13px]">priority_high</span>
                                                            {s.urgencia === 'alta' ? 'Alta' : 'Crítica'}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">category</span>
                                                        {s.area}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                                        {s.date}
                                                    </span>
                                                    {s.jurisdiccion && (
                                                        <span className="flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[14px]">location_on</span>
                                                            {s.jurisdiccion}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Abogado destinatario */}
                                                {s.abogadoId && (
                                                    <div className="mt-2 flex items-center gap-1.5 text-xs text-primary">
                                                        <span className="material-symbols-outlined text-[14px]">person</span>
                                                        <span>Enviada a</span>
                                                        <span className="font-semibold text-white">{s.abogadoNombre}</span>
                                                    </div>
                                                )}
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

                                        {/* Expanded */}
                                        {isOpen && (
                                            <div className="border-t border-border-dark">
                                                <div className="p-5 flex flex-col gap-4">

                                                    {/* Descripción */}
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Descripción</p>
                                                        <p className="text-sm text-slate-300 leading-relaxed">{s.descripcion || '—'}</p>
                                                    </div>

                                                    {/* Presupuesto + partes */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {(s.budgetMin || s.budgetMax) && (
                                                            <div>
                                                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Presupuesto</p>
                                                                <p className="text-sm text-white">
                                                                    {s.budgetMin && s.budgetMax
                                                                        ? `$${Number(s.budgetMin).toLocaleString()} – $${Number(s.budgetMax).toLocaleString()} MXN`
                                                                        : s.budgetMin
                                                                            ? `Desde $${Number(s.budgetMin).toLocaleString()} MXN`
                                                                            : `Hasta $${Number(s.budgetMax).toLocaleString()} MXN`}
                                                                </p>
                                                            </div>
                                                        )}

                                                        {s.partes?.filter(Boolean).length > 0 && (
                                                            <div>
                                                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Partes Involucradas</p>
                                                                <div className="flex flex-wrap gap-1.5">
                                                                    {s.partes.filter(Boolean).map((p, i) => (
                                                                        <span key={i} className="px-2.5 py-1 bg-background-dark rounded-full text-xs text-slate-300 border border-border-dark">{p}</span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Respuesta del abogado */}
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                                                            {s.status === 'pending' ? 'Estado de la solicitud' : 'Respuesta del abogado'}
                                                        </p>
                                                        <RespuestaAbogado solicitud={s} />
                                                    </div>
                                                </div>

                                                {/* Acciones */}
                                                <div className="flex flex-wrap gap-2 px-5 pb-5">

                                                    {/* ACTIVO: Contactar */}
                                                    {(s.status === 'in_progress' || s.status === 'accepted') && s.abogadoId && (
                                                        <button onClick={() => navigate('/cliente/mensajes')}
                                                            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">
                                                            <span className="material-symbols-outlined text-sm">chat</span>
                                                            Contactar al abogado
                                                        </button>
                                                    )}

                                                    {/* RECHAZADO: Buscar otro */}
                                                    {s.status === 'rejected' && (
                                                        <Link to="/buscar"
                                                            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm">
                                                            <span className="material-symbols-outlined text-sm">search</span>
                                                            Buscar otro abogado
                                                        </Link>
                                                    )}

                                                    {/* PENDIENTE o RECHAZADO: Editar (para reenviar) */}
                                                    {(s.status === 'pending' || s.status === 'rejected') && (
                                                        <button onClick={() => navigate(`/cliente/solicitudes/${s.id}/editar`)}
                                                            className="flex items-center gap-1.5 px-4 py-2 border border-border-dark text-slate-400 rounded-lg text-xs font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                                            <span className="material-symbols-outlined text-sm">edit</span>
                                                            Editar solicitud
                                                        </button>
                                                    )}

                                                    {/* COMPLETADO: Reseña */}
                                                    {s.status === 'done' && (
                                                        <button onClick={() => setReviewTarget(s)}
                                                            className="flex items-center gap-1.5 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-lg text-xs font-bold hover:bg-yellow-500/20 transition-colors">
                                                            <span className="material-symbols-outlined text-sm">star</span>
                                                            Calificar al abogado
                                                        </button>
                                                    )}

                                                    {/* Siempre: Eliminar */}
                                                    <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(s.id); }}
                                                        className="flex items-center gap-1.5 px-4 py-2 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold hover:bg-red-500/10 transition-colors ml-auto">
                                                        <span className="material-symbols-outlined text-sm">delete</span>
                                                        Eliminar
                                                    </button>
                                                </div>

                                                {/* Confirm delete */}
                                                {isDelete && (
                                                    <DeleteRow
                                                        solicitud={s}
                                                        onConfirm={() => handleDelete(s.id)}
                                                        onCancel={() => setDeleteTarget(null)}
                                                    />
                                                )}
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
