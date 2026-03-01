import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAbogadoById } from '../utils/store';

function StarRating({ rating }) {
    return (
        <div className="flex text-yellow-400 text-sm gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: rating >= i ? "'FILL' 1" : "'FILL' 0" }}>
                    star
                </span>
            ))}
        </div>
    );
}

export default function LawyerProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, isCliente } = useAuth();
    const [lawyer, setLawyer] = useState(null);
    const [msgFeedback, setMsgFeedback] = useState(false);

    useEffect(() => {
        const data = getAbogadoById(id);
        setLawyer(data);
    }, [id]);

    if (!lawyer) {
        return (
            <div className="flex flex-1 items-center justify-center py-24">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <p className="text-slate-400 text-sm">Cargando perfil...</p>
                </div>
            </div>
        );
    }

    const handleContratar = () => {
        if (!isAuthenticated) { navigate('/login'); return; }
        if (!isCliente) { return; }
        navigate(`/solicitud/nueva?abogado=${lawyer.id}`);
    };

    const handleMensaje = () => {
        if (!isAuthenticated) { navigate('/login'); return; }
        setMsgFeedback(true);
        setTimeout(() => setMsgFeedback(false), 3000);
    };

    return (
        <main className="flex-1 flex justify-center py-8 px-4 md:px-10">
            <div className="w-full max-w-[1200px] flex flex-col gap-6">

                {/* Breadcrumbs */}
                <div className="flex flex-wrap gap-2 px-1 text-sm">
                    <Link to="/" className="text-slate-500 hover:text-primary transition-colors">Inicio</Link>
                    <span className="text-slate-500">/</span>
                    <Link to="/buscar" className="text-slate-500 hover:text-primary transition-colors">Buscar Abogados</Link>
                    <span className="text-slate-500">/</span>
                    <span className="text-slate-900 dark:text-white font-medium">{lawyer.nombre}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* ─── Columna izquierda ─── */}
                    <div className="lg:col-span-8 flex flex-col gap-6">

                        {/* Header */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-slate-200 dark:border-border-dark">
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="relative shrink-0">
                                    {lawyer.img ? (
                                        <div className="rounded-xl h-36 w-36 sm:h-44 sm:w-44 border-2 border-slate-200 dark:border-slate-700 shadow-md overflow-hidden">
                                            <img src={lawyer.img} alt={lawyer.nombre} className="w-full h-full object-cover object-top" />
                                        </div>
                                    ) : (
                                        <div className={`rounded-xl h-36 w-36 sm:h-44 sm:w-44 ${lawyer.color} flex items-center justify-center`}>
                                            <span className="text-5xl font-black text-white">{lawyer.iniciales}</span>
                                        </div>
                                    )}
                                    {lawyer.disponible && (
                                        <div className="absolute -bottom-2 -right-2 bg-green-500 text-white px-2 py-0.5 rounded-full text-[11px] font-bold border-2 border-white dark:border-surface-dark">
                                            ● Disponible
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col justify-center flex-1 pt-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                        <h1 className="text-slate-900 dark:text-white text-2xl md:text-3xl font-bold leading-tight">
                                            {lawyer.nombre}
                                        </h1>
                                        <div className="flex items-center gap-1 bg-yellow-400/10 px-2 py-1 rounded text-yellow-600 dark:text-yellow-400 w-fit">
                                            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                            <span className="font-bold">{lawyer.rating}</span>
                                            <span className="text-xs opacity-80">({lawyer.reviewCount})</span>
                                        </div>
                                    </div>
                                    <p className="text-primary text-base font-medium mb-2">{lawyer.titulo}</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-3">{lawyer.despacho}</p>
                                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-slate-500 dark:text-slate-400 text-sm">
                                        <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">history</span>{lawyer.experiencia} de experiencia</span>
                                        <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">location_on</span>{lawyer.col}, {lawyer.ubicacion}</span>
                                        <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">gavel</span>Cédula: {lawyer.license}</span>
                                        <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">phone</span>{lawyer.telefono}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {lawyer.especialidades?.map((t) => (
                                    <span key={t} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-border-dark/70 text-slate-700 dark:text-slate-200 text-sm font-medium border border-slate-200 dark:border-border-dark">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Sobre Mí */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-slate-200 dark:border-border-dark">
                            <h2 className="text-slate-900 dark:text-white text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">person</span> Sobre Mí
                            </h2>
                            <div className="text-slate-600 dark:text-slate-300 space-y-3">
                                {lawyer.about?.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}
                            </div>

                            {lawyer.education?.length > 0 && (
                                <div className="mt-6 bg-slate-50 dark:bg-background-dark p-4 rounded-lg border border-slate-100 dark:border-border-dark">
                                    <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-xs uppercase tracking-wider">Formación Académica</h3>
                                    <ul className="space-y-3">
                                        {lawyer.education.map((e, i) => (
                                            <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                                                <span className="material-symbols-outlined text-base text-primary pt-0.5">school</span>
                                                <div>
                                                    <span className="block text-slate-900 dark:text-slate-200 font-medium">{e.degree}</span>
                                                    {e.school}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Servicios */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-slate-200 dark:border-border-dark">
                            <h2 className="text-slate-900 dark:text-white text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">work_history</span> Servicios
                            </h2>
                            <div className="space-y-3">
                                {lawyer.services?.map((svc, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-border-dark hover:border-primary/50 transition-colors bg-slate-50 dark:bg-background-dark">
                                        <div>
                                            <h3 className="text-slate-900 dark:text-white font-bold">{svc.nombre}</h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{svc.desc}</p>
                                        </div>
                                        <div className="mt-3 sm:mt-0 sm:text-right">
                                            <span className="text-lg font-bold text-slate-900 dark:text-white">{svc.precio}</span>
                                            <button onClick={handleContratar} className="block text-sm text-primary font-medium hover:underline mt-0.5">
                                                Solicitar →
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reseñas */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-sm border border-slate-200 dark:border-border-dark">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-slate-900 dark:text-white text-xl font-bold flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">rate_review</span> Reseñas
                                </h2>
                                <span className="text-slate-500 text-sm">{lawyer.reviewCount} en total</span>
                            </div>
                            <div className="grid gap-5">
                                {lawyer.reviews?.map((r, i) => (
                                    <div key={i} className="border-b border-slate-100 dark:border-border-dark pb-5 last:border-0 last:pb-0">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-border-dark flex items-center justify-center text-xs font-bold text-slate-700 dark:text-white">
                                                    {r.iniciales}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{r.nombre}</p>
                                                    <p className="text-xs text-slate-500">{r.time}</p>
                                                </div>
                                            </div>
                                            <StarRating rating={r.stars} />
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{r.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ─── Columna derecha ─── */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Tarjeta CTA */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-lg border border-slate-200 dark:border-border-dark lg:sticky lg:top-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Contactar al abogado</h3>
                            <p className="text-sm text-slate-500 mb-4">{lawyer.tarifa}</p>

                            <div className="space-y-3">
                                <button onClick={handleContratar}
                                    className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">description</span>
                                    Enviar Solicitud
                                </button>
                                <button onClick={handleMensaje}
                                    className="w-full bg-transparent border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">chat</span>
                                    Enviar Mensaje
                                </button>
                                {msgFeedback && (
                                    <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg animate-pulse">
                                        <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
                                        <p className="text-xs text-green-400 font-medium">Mensaje enviado. El abogado te contactará pronto.</p>
                                    </div>
                                )}
                            </div>

                            <div className="my-5 border-t border-slate-100 dark:border-border-dark" />

                            <div className="space-y-4 text-sm">
                                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary text-base mt-0.5">location_on</span>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white">{lawyer.despacho}</p>
                                        <p className="text-slate-500">{lawyer.col}, {lawyer.ubicacion}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary text-base">phone</span>
                                    <span>{lawyer.telefono}</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-primary text-base">badge</span>
                                    <span>{lawyer.college}</span>
                                </div>
                            </div>

                            <div className="mt-5 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl flex gap-3 items-start">
                                <span className="material-symbols-outlined text-primary shrink-0 text-base">security</span>
                                <p className="text-xs text-blue-800 dark:text-blue-200 leading-snug">
                                    <strong>Confidencialidad garantizada.</strong> Tu información solo es visible para el abogado seleccionado.
                                </p>
                            </div>
                        </div>

                        {/* Colegi/verificación */}
                        <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-slate-200 dark:border-border-dark">
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-base">verified</span>
                                Credenciales Verificadas
                            </h4>
                            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                                <div className="flex justify-between">
                                    <span>Cédula Profesional</span>
                                    <span className="font-bold text-green-600 dark:text-green-400">✓ {lawyer.license}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Colegio</span>
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">{lawyer.college}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Identidad</span>
                                    <span className="font-bold text-green-600 dark:text-green-400">✓ Verificada</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
