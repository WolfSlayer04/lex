import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';

const LAWYER_NAV = [
    { icon: 'dashboard', label: 'Panel', to: '/abogado/dashboard' },
    { icon: 'inbox', label: 'Solicitudes', to: '/abogado/solicitudes' },
    { icon: 'folder_open', label: 'Mis Casos', to: '/abogado/casos' },
    { icon: 'chat', label: 'Mensajes', to: '/abogado/mensajes' },
    { icon: 'person', label: 'Mi Perfil', to: '/abogado/perfil' },
];

// ── Datos iniciales del formulario ──────────────────────
const INITIAL = {
    nombre: 'Lic. Carlos Méndez',
    titulo: 'Abogado Penalista Senior',
    bufete: 'Bufete Méndez & Asociados',
    bio: 'Especialista en derecho penal con más de 15 años de experiencia litigando en tribunales federales y estatales. Comprometido con la defensa ética y vigorosa de mis clientes.',
    tarifaHora: '2500',
    consultaInicial: '1200',
    pagos: { transferencia: true, tarjeta: true, efectivo: false },
    areas: [
        { id: 1, nombre: 'Derecho Penal', nivel: 'Experto' },
        { id: 2, nombre: 'Derecho Civil', nivel: 'Intermedio' },
    ],
};

export default function AbogadoPerfil() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Form state
    const [form, setForm] = useState(INITIAL);
    const [saved, setSaved] = useState(false);
    const [disponible, setDisponible] = useState(true);
    const [newArea, setNewArea] = useState('');
    const [showNewArea, setShowNewArea] = useState(false);

    const handleChange = (field) => (e) =>
        setForm((prev) => ({ ...prev, [field]: e.target.value }));

    const togglePago = (key) =>
        setForm((prev) => ({ ...prev, pagos: { ...prev.pagos, [key]: !prev.pagos[key] } }));

    const removeArea = (id) =>
        setForm((prev) => ({ ...prev, areas: prev.areas.filter((a) => a.id !== id) }));

    const addArea = () => {
        if (!newArea.trim()) return;
        setForm((prev) => ({
            ...prev,
            areas: [...prev.areas, { id: Date.now(), nombre: newArea.trim(), nivel: 'Intermedio' }],
        }));
        setNewArea('');
        setShowNewArea(false);
    };

    const changeNivel = (id, nivel) =>
        setForm((prev) => ({
            ...prev,
            areas: prev.areas.map((a) => (a.id === id ? { ...a, nivel } : a)),
        }));

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    // Calcula % completado
    const completado = Math.min(
        100,
        [form.nombre, form.titulo, form.bufete, form.bio, form.tarifaHora].filter(Boolean).length * 17 +
        form.areas.length * 7,
    );

    const bioLen = form.bio.length;

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100 font-sans">
            <DashboardSidebar navItems={LAWYER_NAV} subtitle="Panel del Abogado" />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto bg-background-dark">
                <form onSubmit={handleSave}>
                    <div className="w-full max-w-[1000px] mx-auto p-6 lg:p-10 space-y-6">

                        {/* ── Header ── */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                                    Editar Perfil Profesional
                                </h1>
                                <p className="mt-1 text-slate-500 dark:text-slate-400">
                                    Gestiona tu información pública, áreas de práctica y tarifas.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 bg-white dark:bg-surface-dark px-4 py-2 rounded-full border border-slate-200 dark:border-border-dark shadow-sm">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Verificado</span>
                            </div>
                        </div>

                        {/* ── Disponibilidad toggle ── */}
                        <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-primary">
                                <span className="material-symbols-outlined">schedule</span>
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-slate-900 dark:text-white">Disponibilidad para nuevos casos</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Activa esta opción para aparecer en las búsquedas de clientes potenciales.
                                </p>
                            </div>
                            <label className="relative inline-flex cursor-pointer items-center shrink-0">
                                <input
                                    checked={disponible}
                                    onChange={() => setDisponible((v) => !v)}
                                    className="peer sr-only"
                                    type="checkbox"
                                />
                                <div className="h-7 w-12 rounded-full bg-slate-200 dark:bg-slate-700 peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-slate-300 after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white" />
                            </label>
                        </div>

                        {/* ── Main grid ── */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                            {/* ── Left column ── */}
                            <div className="lg:col-span-2 space-y-6">

                                {/* Información Básica */}
                                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm p-6">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">id_card</span>
                                        Información Básica
                                    </h2>

                                    {/* Avatar + campos principales */}
                                    <div className="flex flex-col sm:flex-row gap-6 mb-6 items-center sm:items-start">
                                        {/* Avatar */}
                                        <div className="relative group shrink-0">
                                            <div className="w-28 h-28 rounded-full bg-primary flex items-center justify-center text-white text-3xl font-black ring-4 ring-slate-50 dark:ring-surface-dark shadow-md">
                                                {user?.name?.[0]}{user?.lastname?.[0]}
                                            </div>
                                            <button
                                                type="button"
                                                className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
                                                title="Cambiar foto"
                                            >
                                                <span className="material-symbols-outlined text-sm">edit</span>
                                            </button>
                                        </div>

                                        {/* Nombre / Título / Bufete */}
                                        <div className="flex-1 w-full space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                        Nombre Público
                                                    </label>
                                                    <input
                                                        value={form.nombre}
                                                        onChange={handleChange('nombre')}
                                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                        type="text"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                        Título Profesional
                                                    </label>
                                                    <input
                                                        value={form.titulo}
                                                        onChange={handleChange('titulo')}
                                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                        type="text"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                    Firma / Bufete
                                                </label>
                                                <input
                                                    value={form.bufete}
                                                    onChange={handleChange('bufete')}
                                                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                    type="text"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Biografía */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                            Biografía Profesional
                                        </label>
                                        <textarea
                                            value={form.bio}
                                            onChange={handleChange('bio')}
                                            maxLength={500}
                                            rows={4}
                                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                                        />
                                        <p className="text-xs text-slate-400 mt-1 text-right">{bioLen}/500 caracteres</p>
                                    </div>
                                </div>

                                {/* Tarifas y Servicios */}
                                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm p-6">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">payments</span>
                                        Tarifas y Servicios
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Tarifa por Hora (MXN)
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                                                <input
                                                    value={form.tarifaHora}
                                                    onChange={handleChange('tarifaHora')}
                                                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                    type="number"
                                                    min="0"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Consulta Inicial (MXN)
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                                                <input
                                                    value={form.consultaInicial}
                                                    onChange={handleChange('consultaInicial')}
                                                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                    type="number"
                                                    min="0"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                            Métodos de Pago Aceptados
                                        </label>
                                        <div className="flex flex-wrap gap-3">
                                            {[
                                                { key: 'transferencia', label: 'Transferencia' },
                                                { key: 'tarjeta', label: 'Tarjeta de Crédito' },
                                                { key: 'efectivo', label: 'Efectivo' },
                                            ].map(({ key, label }) => (
                                                <button
                                                    key={key}
                                                    type="button"
                                                    onClick={() => togglePago(key)}
                                                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${form.pagos[key]
                                                        ? 'border-primary bg-primary/5 text-primary dark:bg-primary/10'
                                                        : 'border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-border-dark'
                                                        }`}
                                                >
                                                    {form.pagos[key] && (
                                                        <span className="material-symbols-outlined text-sm mr-1 align-middle">check</span>
                                                    )}
                                                    {label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── Right column ── */}
                            <div className="space-y-6">

                                {/* Áreas de Práctica */}
                                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm p-6">
                                    <div className="flex justify-between items-center mb-5">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">gavel</span>
                                            Áreas de Práctica
                                        </h2>
                                        <button
                                            type="button"
                                            onClick={() => setShowNewArea(true)}
                                            className="text-primary hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                                        >
                                            <span className="material-symbols-outlined text-base">add</span> Añadir
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {form.areas.map((area) => (
                                            <div
                                                key={area.id}
                                                className="p-3 rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark"
                                            >
                                                <div className="flex justify-between items-center mb-2">
                                                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{area.nombre}</h3>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeArea(area.id)}
                                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                                    >
                                                        <span className="material-symbols-outlined text-lg">delete</span>
                                                    </button>
                                                </div>
                                                <select
                                                    value={area.nivel}
                                                    onChange={(e) => changeNivel(area.id, e.target.value)}
                                                    className="w-full text-sm rounded-md border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark text-slate-900 dark:text-white py-1.5 px-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                                >
                                                    <option>Experto</option>
                                                    <option>Intermedio</option>
                                                    <option>Básico</option>
                                                </select>
                                            </div>
                                        ))}

                                        {/* Nuevo área inline */}
                                        {showNewArea && (
                                            <div className="p-3 rounded-lg border border-primary/40 bg-primary/5 dark:bg-primary/10 space-y-2">
                                                <input
                                                    autoFocus
                                                    value={newArea}
                                                    onChange={(e) => setNewArea(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addArea())}
                                                    placeholder="Ej: Derecho Fiscal"
                                                    className="w-full text-sm px-3 py-1.5 rounded-md border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
                                                />
                                                <div className="flex gap-2">
                                                    <button type="button" onClick={addArea} className="flex-1 py-1 rounded-md bg-primary text-white text-xs font-bold hover:bg-blue-700 transition-colors">
                                                        Agregar
                                                    </button>
                                                    <button type="button" onClick={() => setShowNewArea(false)} className="flex-1 py-1 rounded-md border border-slate-200 dark:border-border-dark text-slate-500 dark:text-slate-400 text-xs hover:bg-slate-50 dark:hover:bg-border-dark transition-colors">
                                                        Cancelar
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Cédulas y Licencias */}
                                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm p-6">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">verified_user</span>
                                        Cédulas y Licencias
                                    </h2>
                                    <div className="space-y-3">
                                        {/* Cédula verificada */}
                                        <div className="flex gap-3 items-start p-3 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900/30">
                                            <span className="material-symbols-outlined text-green-600 dark:text-green-400 mt-0.5">check_circle</span>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                    Cédula Federal #{user?.license || '8493021'}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Verificada por LexConecta</p>
                                            </div>
                                        </div>
                                        {/* Pendiente */}
                                        <div className="flex gap-3 items-start p-3 bg-slate-50 dark:bg-background-dark rounded-lg border border-slate-200 dark:border-border-dark">
                                            <span className="material-symbols-outlined text-slate-400 mt-0.5">pending</span>
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">Certificación Mediación</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Pendiente de revisión</p>
                                            </div>
                                            <button type="button" className="text-xs text-primary font-medium hover:underline">
                                                Editar
                                            </button>
                                        </div>
                                        {/* Agregar nueva */}
                                        <button
                                            type="button"
                                            className="w-full py-2 border border-dashed border-slate-300 dark:border-border-dark rounded-lg text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-border-dark transition-colors flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined text-lg">add_circle</span>
                                            Agregar nueva licencia
                                        </button>
                                    </div>
                                </div>

                                {/* Perfil completado */}
                                <div className="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/10 p-5">
                                    <div className="flex justify-between items-end mb-2">
                                        <h3 className="text-sm font-bold text-primary">Perfil Completado</h3>
                                        <span className="text-lg font-black text-primary">{completado}%</span>
                                    </div>
                                    <div className="w-full bg-primary/20 rounded-full h-2 mb-2">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${completado}%` }}
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Completa tu perfil para aumentar tu visibilidad en un 40%.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* ── Action bar ── */}
                        <div className="flex justify-end gap-4 pt-6 pb-8 border-t border-slate-200 dark:border-border-dark">
                            {saved && (
                                <span className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium mr-auto animate-fade-in">
                                    <span className="material-symbols-outlined text-base">check_circle</span>
                                    Cambios guardados exitosamente
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => setForm(INITIAL)}
                                className="px-6 py-2.5 rounded-lg border border-slate-200 dark:border-border-dark text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-border-dark transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined text-[20px]">save</span>
                                Guardar Cambios
                            </button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
}
