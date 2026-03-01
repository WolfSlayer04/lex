import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import {
    getMensajesByAbogado,
    getConversacion,
    sendMessage,
    markConvRead,
} from '../utils/store';

const LAWYER_NAV = [
    { icon: 'dashboard', label: 'Panel', to: '/abogado/dashboard' },
    { icon: 'inbox', label: 'Solicitudes', to: '/abogado/solicitudes', badge: 2 },
    { icon: 'folder_open', label: 'Mis Casos', to: '/abogado/casos' },
    { icon: 'chat', label: 'Mensajes', to: '/abogado/mensajes' },
    { icon: 'person', label: 'Mi Perfil', to: '/abogado/perfil' },
];

export default function MensajesAbogado() {
    const { user } = useAuth();
    const [convs, setConvs] = useState([]);
    const [activeId, setActiveId] = useState(null);
    const [conv, setConv] = useState(null);
    const [texto, setTexto] = useState('');
    const [search, setSearch] = useState('');
    const bottomRef = useRef(null);

    // Abogado demo tiene id '1' o el que está en el store
    const abogadoId = user?.id === 'demo-abogado-1' ? '1' : user?.id;

    const loadConvs = () => {
        const lista = getMensajesByAbogado(abogadoId);
        setConvs(lista);
        return lista;
    };

    useEffect(() => {
        const lista = loadConvs();
        if (!activeId && lista.length > 0) {
            openConv(lista[0].id, lista);
        }
    }, [abogadoId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conv?.messages?.length]);

    const openConv = (id, lista) => {
        setActiveId(id);
        markConvRead(id, 'abogado');
        const data = getConversacion(id);
        setConv(data);
        const updated = lista || getMensajesByAbogado(abogadoId);
        setConvs(updated.map((c) => c.id === id ? { ...c, unreadAbogado: 0 } : c));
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
            from: 'abogado',
            text: txt,
            time: now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
            fecha: 'Hoy',
        };
        sendMessage(activeId, msg);
        setTexto('');

        const updated = getConversacion(activeId);
        setConv({ ...updated });
        loadConvs();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const filtered = convs.filter((c) =>
        !search ||
        c.titulo?.toLowerCase().includes(search.toLowerCase()) ||
        c.clienteId?.toLowerCase().includes(search.toLowerCase())
    );

    const totalUnread = convs.reduce((s, c) => s + (c.unreadAbogado || 0), 0);

    // Obtener nombre del cliente de la conversación activa
    const getClienteInitials = (convData) => {
        if (!convData) return 'CL';
        // Buscar en solicitudes o usar el ID
        return 'CL';
    };

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar
                navItems={LAWYER_NAV.map((n) =>
                    n.to === '/abogado/mensajes' ? { ...n, badge: totalUnread || 0 } : n
                )}
                subtitle="Panel del Abogado"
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
                                    placeholder="Buscar caso o cliente..."
                                    className="w-full h-9 pl-9 pr-3 rounded-lg bg-background-dark border border-border-dark text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/40" />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto divide-y divide-border-dark/60">
                            {filtered.length === 0 ? (
                                <div className="flex flex-col items-center py-16 gap-3 px-4 text-center">
                                    <span className="material-symbols-outlined text-slate-600 text-5xl">chat_bubble_outline</span>
                                    <p className="text-slate-500 text-sm">No hay conversaciones activas.</p>
                                    <Link to="/abogado/solicitudes" className="text-primary text-sm font-bold hover:text-blue-400">
                                        Ver solicitudes →
                                    </Link>
                                </div>
                            ) : (
                                filtered.map((c) => {
                                    const lastMsg = c.messages?.at(-1);
                                    return (
                                        <button key={c.id} onClick={() => handleSelectConv(c.id)}
                                            className={`w-full flex items-start gap-3 p-4 hover:bg-border-dark/40 transition-colors text-left ${activeId === c.id ? 'bg-primary/10 border-l-2 border-primary' : ''}`}>
                                            <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center font-black text-white text-sm shrink-0">
                                                {/* Usamos iniciales del título del caso */}
                                                {c.titulo?.[0] || 'C'}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start mb-0.5">
                                                    <p className={`text-sm font-bold line-clamp-1 ${activeId === c.id ? 'text-primary' : 'text-white'}`}>
                                                        {c.titulo}
                                                    </p>
                                                    {c.unreadAbogado > 0 && (
                                                        <span className="ml-1 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black shrink-0 flex items-center justify-center">
                                                            {c.unreadAbogado}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-[11px] text-primary mb-1 line-clamp-1">
                                                    {lastMsg?.from === 'cliente' ? '👤 Cliente:' : '→ Tú:'}
                                                </p>
                                                <p className="text-xs text-slate-500 line-clamp-1">
                                                    {lastMsg?.text || 'Sin mensajes'}
                                                </p>
                                            </div>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* ── Área de chat ── */}
                    {!conv ? (
                        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8">
                            <span className="material-symbols-outlined text-slate-700 text-7xl">chat</span>
                            <h2 className="text-xl font-bold text-white">Selecciona una conversación</h2>
                            <p className="text-slate-500 text-sm max-w-xs">Las conversaciones con clientes aparecen aquí automáticamente cuando aceptas una solicitud.</p>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col min-w-0">

                            {/* Topbar */}
                            <div className="flex items-center gap-3 px-5 py-3 border-b border-border-dark bg-surface-dark/50 backdrop-blur-sm">
                                <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setActiveId(null)}>
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <div className="w-9 h-9 rounded-full bg-slate-600 flex items-center justify-center text-[11px] font-black text-white">
                                    {conv.titulo?.[0] || 'C'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white line-clamp-1">{conv.titulo}</p>
                                    <p className="text-xs text-slate-500 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px]">person</span>
                                        Cliente verificado · Mérida, Yucatán
                                    </p>
                                </div>
                                <Link to="/abogado/casos"
                                    className="hidden sm:flex items-center gap-1.5 text-xs text-primary hover:text-blue-400 font-semibold transition-colors">
                                    <span className="material-symbols-outlined text-sm">folder_open</span>
                                    Ver caso
                                </Link>
                            </div>

                            {/* Caso banner */}
                            <div className="flex items-center gap-2 px-5 py-2 bg-primary/5 border-b border-primary/10 text-xs text-slate-400">
                                <span className="material-symbols-outlined text-primary text-[14px]">work</span>
                                Expediente: <strong className="text-white ml-1">{conv.titulo}</strong>
                                <span className="mx-2">·</span>
                                <span className="text-slate-500">Mérida, Yucatán</span>
                            </div>

                            {/* Mensajes */}
                            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
                                {conv.messages?.map((msg, i) => {
                                    const isMe = msg.from === 'abogado';
                                    return (
                                        <div key={msg.id || i} className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                                            {!isMe && (
                                                <div className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-[10px] font-black text-white shrink-0">
                                                    {conv.titulo?.[0] || 'C'}
                                                </div>
                                            )}
                                            <div className={`flex flex-col gap-1 max-w-[75%] ${isMe ? 'items-end' : 'items-start'}`}>
                                                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${isMe
                                                    ? 'bg-primary text-white rounded-br-sm'
                                                    : 'bg-surface-dark border border-border-dark/60 text-slate-200 rounded-bl-sm'}`}>
                                                    {msg.text}
                                                </div>
                                                <span className="text-[11px] text-slate-600">{msg.time} {msg.from === 'cliente' ? '· Cliente' : ''}</span>
                                            </div>
                                            {isMe && (
                                                <div className={`w-7 h-7 rounded-full bg-primary flex items-center justify-center text-[10px] font-black text-white shrink-0`}>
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
                                        placeholder="Escribe un mensaje al cliente... (Enter para enviar)"
                                        className="flex-1 px-4 py-3 rounded-xl border border-border-dark bg-background-dark text-white text-sm placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors resize-none max-h-32" />
                                    <button onClick={handleSend} disabled={!texto.trim()}
                                        className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20 disabled:opacity-40 disabled:cursor-not-allowed shrink-0">
                                        <span className="material-symbols-outlined text-xl">send</span>
                                    </button>
                                </div>
                                <p className="text-[11px] text-slate-600 mt-2 text-center">
                                    🔒 Canal cifrado · Comunicación confidencial cliente-abogado
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
