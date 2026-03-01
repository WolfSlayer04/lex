/**
 * RespuestasCliente.jsx  (antes PropuestasSolicitud)
 *
 * Vista del CLIENTE: abogados que respondieron a su solicitud
 * — muestra qué abogados están interesados y cuánto cobran —
 * El cliente puede aceptar uno para iniciar el caso.
 */
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes', badge: 2 },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

// Solicitudes demo locales
const BASE_SOLICITUDES = [
    { id: 101, title: 'Divorcio Mutuo Acuerdo', area: 'Derecho Familiar', status: 'pending', jurisdiccion: 'CDMX', descripcion: 'Proceso de divorcio de mutuo acuerdo.' },
    { id: 102, title: 'Contrato de Arrendamiento', area: 'Derecho Inmobiliario', status: 'in_progress', jurisdiccion: 'Guadalajara, Jalisco', descripcion: 'Revisión y redacción de contrato de arrendamiento comercial.' },
];

// Respuestas simuladas de abogados (lo que el ABOGADO envió desde Oportunidades)
const ABOGADOS_INTERESADOS = [
    {
        id: 'r1',
        nombre: 'Lic. Roberto Martínez',
        especialidad: 'Derecho Penal & Civil',
        experiencia: '15 años',
        rating: 4.9,
        reseñas: 124,
        tarifa: '$800 MXN',
        tipotarifa: 'por consulta',
        plazo: '2–4 semanas',
        tiempoRespuesta: '< 2 horas',
        mensaje: 'He revisado los detalles de su caso y cuento con amplia experiencia en situaciones similares. Puedo ofrecer una estrategia integral desde el primer día. Mi enfoque es transparent y orientado a resultados.',
        disponible: true,
        verificado: true,
        colorAv: 'bg-blue-500/20 text-blue-300',
    },
    {
        id: 'r2',
        nombre: 'Lic. Ana García',
        especialidad: 'Derecho Familiar y Civil',
        experiencia: '10 años',
        rating: 4.8,
        reseñas: 87,
        tarifa: '$600 MXN',
        tipotarifa: 'por consulta',
        plazo: '1–3 semanas',
        tiempoRespuesta: '< 4 horas',
        mensaje: 'Su caso es exactamente mi área de especialización. He representado a más de 200 clientes en situaciones similares con resultados favorables. Disponible para resolver todas sus dudas desde el primer contacto.',
        disponible: true,
        verificado: true,
        colorAv: 'bg-purple-500/20 text-purple-300',
    },
    {
        id: 'r3',
        nombre: 'Bufete Rodríguez & Asoc.',
        especialidad: 'Derecho Corporativo y Civil',
        experiencia: '20+ años',
        rating: 4.7,
        reseñas: 200,
        tarifa: 'A cotizar',
        tipotarifa: 'según alcance',
        plazo: 'Variable',
        tiempoRespuesta: '< 24 horas',
        mensaje: 'Nuestro equipo de especialistas tiene décadas de experiencia en casos complejos. Le ofrecemos una evaluación inicial gratuita para determinar la mejor estrategia.',
        disponible: false,
        verificado: true,
        colorAv: 'bg-green-500/20 text-green-300',
    },
];

function StarBar({ rating }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
                <span
                    key={i}
                    className="material-symbols-outlined text-yellow-400 text-sm"
                    style={{ fontVariationSettings: `'FILL' ${rating >= i ? 1 : 0}` }}
                >
                    star
                </span>
            ))}
        </div>
    );
}

export default function RespuestasCliente() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [solicitud, setSolicitud] = useState(null);
    const [aceptado, setAceptado] = useState(null);   // id del abogado aceptado
    const [confirmar, setConfirmar] = useState(null);   // id pendiente de confirmar
    const [orden, setOrden] = useState('rating');

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('solicitudes') || '[]');
        const all = [...saved, ...BASE_SOLICITUDES];
        const found = all.find((s) => String(s.id) === String(id));
        setSolicitud(found || null);
    }, [id]);

    const handleAceptar = (abogadoId) => setConfirmar(abogadoId);

    const handleConfirmar = () => {
        const abogado = ABOGADOS_INTERESADOS.find((a) => a.id === confirmar);
        setAceptado(confirmar);
        setConfirmar(null);

        // Actualiza la solicitud en localStorage como "en proceso"
        const saved = JSON.parse(localStorage.getItem('solicitudes') || '[]');
        const updated = saved.map((s) =>
            String(s.id) === String(id)
                ? { ...s, status: 'in_progress', abogado: { name: abogado?.nombre, specialty: abogado?.especialidad } }
                : s
        );
        localStorage.setItem('solicitudes', JSON.stringify(updated));
    };

    const ordenados = [...ABOGADOS_INTERESADOS].sort((a, b) =>
        orden === 'rating' ? b.rating - a.rating :
            orden === 'precio' ? 0 :  // precio es string, no ordenable fácil
                a.tiempoRespuesta.localeCompare(b.tiempoRespuesta)
    );

    if (!solicitud) {
        return (
            <div className="flex min-h-screen bg-background-dark text-slate-100">
                <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />
                <main className="flex-1 lg:ml-72 flex items-center justify-center">
                    <div className="text-center">
                        <span className="material-symbols-outlined text-slate-700 text-6xl">search_off</span>
                        <p className="text-slate-400 mt-4">Solicitud no encontrada.</p>
                        <Link to="/cliente/solicitudes" className="mt-4 inline-block text-primary hover:underline text-sm">← Volver</Link>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">

                    {/* Breadcrumb */}
                    <nav className="flex items-center text-sm text-slate-500 font-medium gap-2 flex-wrap">
                        <Link to="/cliente/dashboard" className="hover:text-primary transition-colors">Inicio</Link>
                        <span>/</span>
                        <Link to="/cliente/solicitudes" className="hover:text-primary transition-colors">Mis Solicitudes</Link>
                        <span>/</span>
                        <span className="text-white truncate max-w-xs">{solicitud.title}</span>
                        <span>/</span>
                        <span className="text-slate-400">Abogados interesados</span>
                    </nav>

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">{solicitud.title}</h1>
                            <p className="text-slate-400 mt-1 text-sm flex flex-wrap items-center gap-2">
                                <span className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-base">category</span>
                                    {solicitud.area}
                                </span>
                                {solicitud.jurisdiccion && (
                                    <>
                                        <span>·</span>
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-base">location_on</span>
                                            {solicitud.jurisdiccion}
                                        </span>
                                    </>
                                )}
                            </p>
                        </div>
                        <span className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-full text-xs font-bold shrink-0 self-start">
                            {ABOGADOS_INTERESADOS.length} abogados respondieron
                        </span>
                    </div>

                    {/* Resumen de la solicitud */}
                    <div className="bg-surface-dark rounded-xl border border-border-dark p-4 flex flex-col sm:flex-row gap-4 items-start">
                        <div className="flex-1">
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Tu solicitud</p>
                            <p className="text-sm text-slate-300 leading-relaxed">{solicitud.descripcion || 'Sin descripción.'}</p>
                        </div>
                        <button onClick={() => navigate(`/cliente/solicitudes/${id}/editar`)}
                            className="flex items-center gap-1.5 px-3 py-2 border border-border-dark text-slate-400 rounded-lg text-xs font-semibold hover:bg-border-dark hover:text-white transition-colors shrink-0">
                            <span className="material-symbols-outlined text-sm">edit</span>
                            Editar solicitud
                        </button>
                    </div>

                    {/* Banner de abogado aceptado */}
                    {aceptado && (
                        <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                            <span className="material-symbols-outlined text-green-400 text-2xl">check_circle</span>
                            <div className="flex-1">
                                <p className="font-bold text-green-400">¡Abogado contratado!</p>
                                <p className="text-sm text-slate-300">
                                    Has aceptado a <strong>{ABOGADOS_INTERESADOS.find((a) => a.id === aceptado)?.nombre}</strong>. Recibirás un mensaje de contacto pronto.
                                </p>
                            </div>
                            <Link to="/cliente/solicitudes" className="text-xs text-green-400 hover:underline font-semibold shrink-0">
                                Ver mis solicitudes →
                            </Link>
                        </div>
                    )}

                    {/* Orden */}
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <p className="text-sm text-slate-400">
                            <span className="text-white font-semibold">{ABOGADOS_INTERESADOS.length}</span> abogados están interesados en tu caso
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">Ordenar:</span>
                            {[
                                { val: 'rating', label: 'Mejor valorado' },
                                { val: 'precio', label: 'Precio' },
                                { val: 'tiempo', label: 'Más rápido' },
                            ].map(({ val, label }) => (
                                <button key={val} onClick={() => setOrden(val)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${orden === val ? 'bg-primary text-white' : 'bg-surface-dark border border-border-dark text-slate-400 hover:text-white hover:border-primary/40'
                                        }`}>
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Lista de abogados interesados */}
                    <div className="flex flex-col gap-4">
                        {ordenados.map((a) => {
                            const isAceptado = aceptado === a.id;
                            const isConfirmar = confirmar === a.id;

                            return (
                                <div key={a.id} className={`bg-surface-dark rounded-xl border overflow-hidden transition-all ${isAceptado ? 'border-green-500/40 shadow-lg shadow-green-900/10' :
                                        isConfirmar ? 'border-primary/60 shadow-lg shadow-blue-900/10' :
                                            'border-border-dark hover:border-primary/30'
                                    }`}>
                                    <div className="p-5">
                                        <div className="flex flex-col sm:flex-row gap-4">

                                            {/* Avatar con iniciales */}
                                            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-black shrink-0 ${a.colorAv}`}>
                                                {a.nombre.split(' ').map((w, i) => i < 2 ? w[0] : '').join('')}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                {/* Nombre + tarifa */}
                                                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="text-white font-bold text-base">{a.nombre}</h3>
                                                            {a.verificado && (
                                                                <span className="flex items-center gap-0.5 text-green-400 text-xs font-semibold">
                                                                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                                                                    Verificado
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-primary text-sm">{a.especialidad}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-white font-black text-lg leading-none">{a.tarifa}</p>
                                                        <p className="text-slate-500 text-xs mt-0.5">{a.tipotarifa}</p>
                                                        {a.plazo && a.plazo !== 'Variable' && (
                                                            <p className="text-xs text-slate-500 mt-0.5">Plazo: {a.plazo}</p>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Stats */}
                                                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2 mb-3">
                                                    <div className="flex items-center gap-1">
                                                        <StarBar rating={a.rating} />
                                                        <span className="font-bold text-white ml-1">{a.rating}</span>
                                                        <span>({a.reseñas} reseñas)</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-sm">history</span>
                                                        {a.experiencia}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-sm">schedule</span>
                                                        Responde en {a.tiempoRespuesta}
                                                    </div>
                                                    <div className={`flex items-center gap-1 ${a.disponible ? 'text-green-400' : 'text-slate-500'}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${a.disponible ? 'bg-green-400' : 'bg-slate-600'}`} />
                                                        {a.disponible ? 'Disponible ahora' : 'Agenda llena'}
                                                    </div>
                                                </div>

                                                {/* Mensaje del abogado */}
                                                <div className="bg-background-dark rounded-lg p-3 border border-border-dark">
                                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Mensaje del abogado</p>
                                                    <p className="text-sm text-slate-300 leading-relaxed">{a.mensaje}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer de acciones */}
                                    <div className="border-t border-border-dark bg-background-dark/40 px-5 py-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                        {isAceptado ? (
                                            <span className="flex items-center gap-2 text-green-400 text-sm font-bold">
                                                <span className="material-symbols-outlined text-lg">check_circle</span>
                                                Contratado — El abogado te contactará pronto
                                            </span>
                                        ) : isConfirmar ? (
                                            <>
                                                <p className="text-sm text-white font-semibold flex-1">
                                                    ¿Contratar a <span className="text-primary">{a.nombre}</span> por {a.tarifa}?
                                                </p>
                                                <div className="flex gap-2">
                                                    <button onClick={() => setConfirmar(null)}
                                                        className="px-4 py-2 border border-border-dark text-slate-400 rounded-lg text-xs font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                                        Cancelar
                                                    </button>
                                                    <button onClick={handleConfirmar}
                                                        className="px-4 py-2 bg-green-500 text-white rounded-lg text-xs font-bold hover:bg-green-600 transition-colors flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-sm">check</span>
                                                        Confirmar
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <Link to="/buscar" className="flex items-center gap-1.5 px-4 py-2 border border-border-dark text-slate-400 rounded-lg text-xs font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                                    <span className="material-symbols-outlined text-sm">person</span>
                                                    Ver perfil completo
                                                </Link>
                                                {!aceptado && (
                                                    <button
                                                        onClick={() => handleAceptar(a.id)}
                                                        disabled={!a.disponible}
                                                        className={`flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-bold transition-all sm:ml-auto ${a.disponible
                                                                ? 'bg-primary text-white hover:bg-blue-700 shadow-lg shadow-blue-900/20'
                                                                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                                            }`}
                                                    >
                                                        <span className="material-symbols-outlined text-sm">handshake</span>
                                                        {a.disponible ? 'Contratar este abogado' : 'Sin disponibilidad'}
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pie */}
                    <div className="flex justify-between items-center pt-2">
                        <Link to="/cliente/solicitudes" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Volver a Mis Solicitudes
                        </Link>
                        <Link to="/buscar" className="flex items-center gap-1.5 text-sm text-primary hover:text-blue-400 transition-colors font-semibold">
                            <span className="material-symbols-outlined text-lg">search</span>
                            Buscar más abogados
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
