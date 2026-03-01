import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import {
    getMensajesByCliente,
    getConversacion,
    sendMessage,
    markConvRead,
} from '../utils/store';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes' },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

export default function MensajesCliente() {
    const { user } = useAuth();
    const [convs, setConvs] = useState([]);
    const [activeId, setActiveId] = useState(null);
    const [conv, setConv] = useState(null);
    const [texto, setTexto] = useState('');
    const [search, setSearch] = useState('');
    const bottomRef = useRef(null);

    // Carga inicial
    const loadConvs = () => {
        const lista = getMensajesByCliente(user.id);
        setConvs(lista);
        return lista;
    };

    useEffect(() => {
        const lista = loadConvs();
        // Seleccionar la primera si no hay activa
        if (!activeId && lista.length > 0) {
            openConv(lista[0].id, lista);
        }
    }, [user.id]);

    // Scroll al final cuando cambian los mensajes
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conv?.messages?.length]);

    const openConv = (id, lista) => {
        setActiveId(id);
        markConvRead(id, 'cliente');
        const data = getConversacion(id);
        setConv(data);
        // Re-cargar lista para actualizar badges
        const updated = lista || getMensajesByCliente(user.id);
        setConvs(updated.map((c) => c.id === id ? { ...c, unreadCliente: 0 } : c));
    };

    const handleSelectConv = (id) => {
        openConv(id);
        loadConvs();
    };

    const handleSend = () => {
        const txt = texto.trim();
        if (!txt || !activeId) return;

        const now = new Date();
        const msg = {
            id: Date.now(),
            from: 'cliente',
            text: txt,
            time: now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
            fecha: 'Hoy',
        };
        sendMessage(activeId, msg);
        setTexto('');

        // Recargar conversación
        const updated = getConversacion(activeId);
        setConv({ ...updated });

        // Respuesta automática del abogado (simulada con delay)
        setTimeout(() => {
            const autoReply = generarRespuesta(txt, updated?.abogadoNombre);
            const replyMsg = {
                id: Date.now() + 1,
                from: 'abogado',
                text: autoReply,
                time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
                fecha: 'Hoy',
            };
            sendMessage(activeId, replyMsg);
            const latest = getConversacion(activeId);
            setConv({ ...latest });
            loadConvs();
        }, 1200 + Math.random() * 800);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const filtered = convs.filter((c) =>
        !search ||
        c.abogadoNombre?.toLowerCase().includes(search.toLowerCase()) ||
        c.titulo?.toLowerCase().includes(search.toLowerCase())
    );

    const totalUnread = convs.reduce((s, c) => s + (c.unreadCliente || 0), 0);

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar
                navItems={CLIENT_NAV.map((n) =>
                    n.to === '/cliente/mensajes' ? { ...n, badge: totalUnread || 0 } : n
                )}
                subtitle="Panel del Cliente"
            />

            <main className="flex-1 lg:ml-72 flex flex-col h-screen overflow-hidden">
                <div className="flex flex-1 h-full overflow-hidden">

                    {/* ── Lista de conversaciones ── */}
                    <div className={`w-80 shrink-0 flex flex-col border-r border-border-dark bg-surface-dark ${activeId ? 'hidden md:flex' : 'flex'}`}>
                        <div className="p-4 border-b border-border-dark">
                            <h1 className="text-xl font-black text-white mb-3">Mensajes</h1>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-base">search</span>
                                <input value={search} onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Buscar conversación..."
                                    className="w-full h-9 pl-9 pr-3 rounded-lg bg-background-dark border border-border-dark text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/40" />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto divide-y divide-border-dark/60">
                            {filtered.length === 0 ? (
                                <div className="flex flex-col items-center py-16 gap-3 px-4 text-center">
                                    <span className="material-symbols-outlined text-slate-600 text-5xl">chat_bubble_outline</span>
                                    <p className="text-slate-500 text-sm">No hay conversaciones aún.</p>
                                    <Link to="/buscar" className="text-primary text-sm font-bold hover:text-blue-400">
                                        Buscar un abogado →
                                    </Link>
                                </div>
                            ) : (
                                filtered.map((c) => (
                                    <button key={c.id} onClick={() => handleSelectConv(c.id)}
                                        className={`w-full flex items-start gap-3 p-4 hover:bg-border-dark/40 transition-colors text-left ${activeId === c.id ? 'bg-primary/10 border-l-2 border-primary' : ''}`}>
                                        <div className={`w-10 h-10 rounded-full ${c.abogadoColor || 'bg-blue-600'} flex items-center justify-center font-black text-white text-sm shrink-0 relative`}>
                                            {c.abogadoIniciales}
                                            {c.abogadoDisponible && (
                                                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-surface-dark" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-0.5">
                                                <p className={`text-sm font-bold line-clamp-1 ${activeId === c.id ? 'text-primary' : 'text-white'}`}>
                                                    {c.abogadoNombre}
                                                </p>
                                                {c.unreadCliente > 0 && (
                                                    <span className="ml-1 shrink-0 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center">
                                                        {c.unreadCliente}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-[11px] text-primary mb-1 line-clamp-1">{c.titulo}</p>
                                            <p className="text-xs text-slate-500 line-clamp-1">
                                                {c.messages?.at(-1)?.text || 'Sin mensajes'}
                                            </p>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>

                    {/* ── Área de chat ── */}
                    {!conv ? (
                        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8">
                            <span className="material-symbols-outlined text-slate-700 text-7xl">chat</span>
                            <h2 className="text-xl font-bold text-white">Selecciona una conversación</h2>
                            <p className="text-slate-500 text-sm max-w-xs">O envía una nueva solicitud a un abogado para iniciar un chat.</p>
                            <Link to="/buscar" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors">
                                Buscar abogado
                            </Link>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col min-w-0">

                            {/* Topbar */}
                            <div className="flex items-center gap-3 px-5 py-3 border-b border-border-dark bg-surface-dark/50 backdrop-blur-sm">
                                <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setActiveId(null)}>
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <div className={`w-9 h-9 rounded-full ${conv.abogadoColor || 'bg-blue-600'} flex items-center justify-center font-black text-white text-xs relative`}>
                                    {conv.abogadoIniciales}
                                    {conv.abogadoDisponible && <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-surface-dark" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white line-clamp-1">{conv.abogadoNombre}</p>
                                    <p className="text-xs text-slate-500 line-clamp-1">
                                        <span className="material-symbols-outlined text-[12px] align-middle">work</span>{' '}
                                        {conv.titulo}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {conv.abogadoDisponible ? (
                                        <span className="text-xs text-green-400 font-semibold flex items-center gap-1">
                                            <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                                            Disponible
                                        </span>
                                    ) : (
                                        <span className="text-xs text-slate-500">Ocupado</span>
                                    )}
                                </div>
                            </div>

                            {/* Caso banner */}
                            <div className="flex items-center gap-2 px-5 py-2 bg-primary/5 border-b border-primary/10 text-xs text-slate-400">
                                <span className="material-symbols-outlined text-primary text-[14px]">work</span>
                                Caso: <strong className="text-white ml-1">{conv.titulo}</strong>
                            </div>

                            {/* Mensajes */}
                            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
                                {conv.messages?.map((msg, i) => {
                                    const isMe = msg.from === 'cliente';
                                    return (
                                        <div key={msg.id || i} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                                            {!isMe && (
                                                <div className={`w-7 h-7 rounded-full ${conv.abogadoColor || 'bg-blue-600'} flex items-center justify-center text-[10px] font-black text-white shrink-0`}>
                                                    {conv.abogadoIniciales}
                                                </div>
                                            )}
                                            <div className={`flex flex-col gap-1 max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                                                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${isMe
                                                    ? 'bg-primary text-white rounded-br-sm'
                                                    : 'bg-surface-dark border border-border-dark/60 text-slate-200 rounded-bl-sm'}`}>
                                                    {msg.text}
                                                </div>
                                                <span className="text-[11px] text-slate-600">{msg.time}</span>
                                            </div>
                                            {isMe && (
                                                <div className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-[10px] font-black text-white shrink-0">
                                                    {user?.name?.[0]}{user?.lastname?.[0] || ''}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                                <div ref={bottomRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 border-t border-border-dark bg-surface-dark/30">
                                <div className="flex gap-3 items-end">
                                    <textarea value={texto} onChange={(e) => setTexto(e.target.value)}
                                        onKeyDown={handleKeyDown} rows={1}
                                        placeholder="Escribe un mensaje... (Enter para enviar)"
                                        className="flex-1 px-4 py-3 rounded-xl border border-border-dark bg-background-dark text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors resize-none max-h-32" />
                                    <button onClick={handleSend} disabled={!texto.trim()}
                                        className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">
                                        <span className="material-symbols-outlined text-xl">send</span>
                                    </button>
                                </div>
                                <p className="text-[11px] text-slate-600 mt-2 text-center">
                                    🔒 Comunicación cifrada y confidencial · Despacho en Mérida, Yucatán
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

// ─── Respuestas automáticas del abogado ───────────────────────────────────
function generarRespuesta(msgTexto, abogadoNombre) {
    const t = msgTexto.toLowerCase();
    const nombre = abogadoNombre?.split(' ').slice(0, 2).join(' ') || 'El abogado';

    if (t.includes('precio') || t.includes('costo') || t.includes('tarifa') || t.includes('cuánto')) {
        return 'Los honorarios varían según la complejidad del caso. Le prepararé un presupuesto detallado en las próximas horas con las condiciones específicas para su situación.';
    }
    if (t.includes('reunión') || t.includes('cita') || t.includes('cuándo') || t.includes('disponible')) {
        return 'Tengo disponibilidad esta semana. ¿Le viene bien el jueves por la mañana en mi despacho? Está ubicado en Paseo de Montejo 462, Centro Histórico de Mérida.';
    }
    if (t.includes('documento') || t.includes('archivo') || t.includes('papeles') || t.includes('acta')) {
        return 'Para avanzar necesitamos que nos haga llegar los documentos solicitados. Puede traerlos directamente al despacho o enviarnos copias digitales por este medio.';
    }
    if (t.includes('gracias') || t.includes('muchas gracias') || t.includes('perfecto')) {
        return 'Con mucho gusto. Estoy a sus órdenes para cualquier duda adicional. Seguimos en contacto.';
    }
    if (t.includes('urgente') || t.includes('urgencia') || t.includes('inmediato')) {
        return 'Entendido. Dada la urgencia del caso, le doy prioridad inmediata. ¿Puede llamarme ahora al (999) 234-5678 para coordinar los detalles?';
    }
    if (t.includes('hola') || t.includes('buenas') || t.includes('buen')) {
        return '¡Hola! Buen día. Estoy revisando su caso con atención. ¿En qué le puedo apoyar en este momento?';
    }
    const respuestas = [
        'He tomado nota de lo que me comenta. Lo analizo y le doy una respuesta formal en breve.',
        'Entendido. Voy a revisar los detalles y le confirmo los próximos pasos para su caso.',
        'Muy bien, con esa información ya puedo prepararle una propuesta. Le escribo hoy mismo.',
        'Le agradezco la información. Procedo a revisar los antecedentes y le respondo formalmente.',
        'Perfecto, con esto tenemos lo necesario para avanzar. ¿Tiene alguna duda adicional?',
    ];
    return respuestas[Math.floor(Math.random() * respuestas.length)];
}
