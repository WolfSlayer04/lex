import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes', badge: 2 },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

const NOTIFICATION_OPTIONS = [
    { key: 'email', icon: 'mail', label: 'Correo Electrónico', desc: 'Recibe actualizaciones en tu correo' },
    { key: 'sms', icon: 'sms', label: 'Mensajes de Texto', desc: 'Notificaciones vía SMS' },
    { key: 'push', icon: 'notifications', label: 'Notificaciones Push', desc: 'Alertas en tiempo real en el navegador' },
];

const PRIVACY_OPTIONS = [
    { key: 'showCases', label: 'Mostrar mis casos activos a abogados verificados' },
    { key: 'allowSearch', label: 'Permitir que abogados me contacten por mi perfil' },
    { key: 'newsletter', label: 'Recibir novedades legales y promociones de LexConecta' },
];

export default function ClientePerfil() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const initials = user
        ? `${user.name?.[0] || ''}${user.lastname?.[0] || ''}`.toUpperCase()
        : '';

    // ── Form State ──────────────────────────────────────
    const [form, setForm] = useState({
        nombre: user?.name || 'Ana',
        apellido: user?.lastname || 'García',
        email: user?.email || 'cliente@demo.com',
        telefono: '+52 55 1234 5678',
        ubicacion: 'Ciudad de México, CDMX',
        bio: 'Busco asesoría legal especializada en derecho familiar y contratos. Prefiero comunicación clara y soluciones prácticas.',
    });

    const [notif, setNotif] = useState({ email: true, sms: false, push: true });
    const [privacy, setPrivacy] = useState({ showCases: true, allowSearch: true, newsletter: false });
    const [currentPass, setCurrentPass] = useState('');
    const [newPass, setNewPass] = useState('');
    const [confirmPass, setConfirmPass] = useState('');
    const [showPassSection, setShowPassSection] = useState(false);
    const [saved, setSaved] = useState(false);
    const [passError, setPassError] = useState('');

    // ── Handlers ─────────────────────────────────────────
    const handleChange = (field) => (e) =>
        setForm((p) => ({ ...p, [field]: e.target.value }));

    const handleSave = (e) => {
        e.preventDefault();
        if (showPassSection) {
            if (!currentPass) { setPassError('Ingresa tu contraseña actual.'); return; }
            if (newPass.length < 8) { setPassError('La nueva contraseña debe tener al menos 8 caracteres.'); return; }
            if (newPass !== confirmPass) { setPassError('Las contraseñas no coinciden.'); return; }
        }
        setPassError('');
        setSaved(true);
        setTimeout(() => setSaved(false), 3500);
    };

    // Completado %
    const fields = [form.nombre, form.apellido, form.email, form.telefono, form.ubicacion, form.bio];
    const completado = Math.round((fields.filter(Boolean).length / fields.length) * 100);

    const bioLen = form.bio.length;

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100 overflow-hidden">

            {/* Sidebar */}
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            {/* Main */}
            <main className="flex-1 lg:ml-72 flex flex-col min-h-screen bg-background-dark overflow-y-auto">
                <form onSubmit={handleSave}>
                    <div className="p-6 md:p-10 max-w-5xl mx-auto w-full space-y-6">

                        {/* ── Header ── */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-3xl font-black tracking-tight text-white">Mi Perfil</h1>
                                <p className="mt-1 text-text-muted">
                                    Gestiona tu información personal, seguridad y preferencias.
                                </p>
                            </div>
                            {/* Completion badge */}
                            <div className="flex items-center gap-3 bg-surface-dark px-4 py-2 rounded-full border border-border-dark shadow-sm">
                                <div className="relative w-8 h-8">
                                    <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
                                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" className="text-border-dark" />
                                        <circle
                                            cx="18" cy="18" r="15.9" fill="none"
                                            stroke="currentColor" strokeWidth="3"
                                            strokeDasharray={`${completado} ${100 - completado}`}
                                            strokeLinecap="round"
                                            className="text-primary transition-all duration-700"
                                        />
                                    </svg>
                                    <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-primary">{completado}%</span>
                                </div>
                                <span className="text-sm font-medium text-slate-300">Perfil completado</span>
                            </div>
                        </div>

                        {/* ── Grid ── */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                            {/* ── Left col ── */}
                            <div className="lg:col-span-2 space-y-6">

                                {/* Información Personal */}
                                <div className="bg-surface-dark rounded-xl border border-border-dark p-6 shadow-sm">
                                    <h2 className="text-base font-bold text-white mb-5 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-xl">person</span>
                                        Información Personal
                                    </h2>

                                    {/* Avatar row */}
                                    <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start mb-6">
                                        {/* Avatar */}
                                        <div className="relative shrink-0 group">
                                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white text-3xl font-black ring-4 ring-background-dark shadow-lg shadow-primary/30">
                                                {initials}
                                            </div>
                                            <button
                                                type="button"
                                                className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors border-2 border-background-dark"
                                                title="Cambiar foto"
                                            >
                                                <span className="material-symbols-outlined text-sm">edit</span>
                                            </button>
                                        </div>

                                        {/* Name + email */}
                                        <div className="flex-1 w-full space-y-3">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Nombre</label>
                                                    <input
                                                        value={form.nombre}
                                                        onChange={handleChange('nombre')}
                                                        className="w-full px-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 transition-colors"
                                                        placeholder="Tu nombre"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Apellido</label>
                                                    <input
                                                        value={form.apellido}
                                                        onChange={handleChange('apellido')}
                                                        className="w-full px-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 transition-colors"
                                                        placeholder="Tu apellido"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Correo Electrónico</label>
                                                <div className="relative">
                                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-[18px]">mail</span>
                                                    <input
                                                        value={form.email}
                                                        onChange={handleChange('email')}
                                                        type="email"
                                                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 transition-colors"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Teléfono + ubicación */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Teléfono</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-[18px]">phone</span>
                                                <input
                                                    value={form.telefono}
                                                    onChange={handleChange('telefono')}
                                                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 transition-colors"
                                                    placeholder="+52 55 0000 0000"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Ubicación</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-[18px]">location_on</span>
                                                <input
                                                    value={form.ubicacion}
                                                    onChange={handleChange('ubicacion')}
                                                    className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 transition-colors"
                                                    placeholder="Ciudad, Estado"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bio */}
                                    <div>
                                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">
                                            Sobre ti <span className="normal-case font-normal text-slate-500">(opcional)</span>
                                        </label>
                                        <textarea
                                            value={form.bio}
                                            onChange={handleChange('bio')}
                                            maxLength={300}
                                            rows={3}
                                            placeholder="Cuéntanos brevemente sobre tu situación o necesidades legales..."
                                            className="w-full px-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 placeholder-slate-600 resize-none transition-colors"
                                        />
                                        <p className="text-xs text-slate-500 mt-1 text-right">{bioLen}/300 caracteres</p>
                                    </div>
                                </div>

                                {/* Seguridad */}
                                <div className="bg-surface-dark rounded-xl border border-border-dark p-6 shadow-sm">
                                    <div className="flex items-center justify-between mb-5">
                                        <h2 className="text-base font-bold text-white flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-xl">lock</span>
                                            Seguridad
                                        </h2>
                                        <button
                                            type="button"
                                            onClick={() => setShowPassSection((v) => !v)}
                                            className="text-xs text-primary font-semibold hover:text-blue-400 flex items-center gap-1 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-sm">
                                                {showPassSection ? 'expand_less' : 'edit'}
                                            </span>
                                            {showPassSection ? 'Cancelar' : 'Cambiar contraseña'}
                                        </button>
                                    </div>

                                    {/* Cuenta vinculada info */}
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-background-dark border border-border-dark mb-4">
                                        <span className="material-symbols-outlined text-green-400">verified_user</span>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-white">Cuenta verificada</p>
                                            <p className="text-xs text-text-muted">{form.email}</p>
                                        </div>
                                        <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">Activa</span>
                                    </div>

                                    {/* Password form */}
                                    {showPassSection && (
                                        <div className="space-y-3 pt-2 border-t border-border-dark">
                                            {passError && (
                                                <p className="text-xs text-red-400 flex items-center gap-1 pt-2">
                                                    <span className="material-symbols-outlined text-sm">error</span>
                                                    {passError}
                                                </p>
                                            )}
                                            <div className="pt-2">
                                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Contraseña Actual</label>
                                                <input
                                                    value={currentPass}
                                                    onChange={(e) => setCurrentPass(e.target.value)}
                                                    type="password"
                                                    className="w-full px-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Nueva Contraseña</label>
                                                    <input
                                                        value={newPass}
                                                        onChange={(e) => setNewPass(e.target.value)}
                                                        type="password"
                                                        className="w-full px-3 py-2.5 rounded-lg border border-border-dark bg-background-dark text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                                        placeholder="Mín. 8 caracteres"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Confirmar Contraseña</label>
                                                    <input
                                                        value={confirmPass}
                                                        onChange={(e) => setConfirmPass(e.target.value)}
                                                        type="password"
                                                        className={`w-full px-3 py-2.5 rounded-lg border bg-background-dark text-white text-sm focus:outline-none focus:ring-2 ${confirmPass && confirmPass !== newPass
                                                                ? 'border-red-500/50 focus:ring-red-500/30'
                                                                : 'border-border-dark focus:ring-primary/50'
                                                            }`}
                                                        placeholder="Repite la contraseña"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Notificaciones */}
                                <div className="bg-surface-dark rounded-xl border border-border-dark p-6 shadow-sm">
                                    <h2 className="text-base font-bold text-white mb-5 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-xl">notifications</span>
                                        Notificaciones
                                    </h2>
                                    <div className="space-y-3">
                                        {NOTIFICATION_OPTIONS.map(({ key, icon, label, desc }) => (
                                            <div
                                                key={key}
                                                className="flex items-center justify-between p-3 rounded-lg border border-border-dark bg-background-dark hover:border-primary/30 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${notif[key] ? 'bg-primary/10 text-primary' : 'bg-border-dark text-slate-500'} transition-colors`}>
                                                        <span className="material-symbols-outlined text-[18px]">{icon}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold text-white">{label}</p>
                                                        <p className="text-xs text-text-muted">{desc}</p>
                                                    </div>
                                                </div>
                                                <label className="relative inline-flex cursor-pointer items-center shrink-0">
                                                    <input
                                                        checked={notif[key]}
                                                        onChange={() => setNotif((p) => ({ ...p, [key]: !p[key] }))}
                                                        className="peer sr-only"
                                                        type="checkbox"
                                                    />
                                                    <div className="h-6 w-11 rounded-full bg-border-dark peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-slate-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-[20px] peer-checked:after:border-white" />
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ── Right col ── */}
                            <div className="space-y-6">

                                {/* Resumen rápido */}
                                <div className="bg-surface-dark rounded-xl border border-border-dark p-5 shadow-sm">
                                    <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg">account_circle</span>
                                        Resumen de cuenta
                                    </h3>
                                    <div className="space-y-3">
                                        {[
                                            { icon: 'description', label: 'Solicitudes activas', val: '2' },
                                            { icon: 'chat', label: 'Mensajes sin leer', val: '2', highlight: true },
                                            { icon: 'folder', label: 'Documentos guardados', val: '5' },
                                            { icon: 'star', label: 'Abogados guardados', val: '3' },
                                        ].map(({ icon, label, val, highlight }) => (
                                            <div key={label} className="flex items-center justify-between py-2 border-b border-border-dark last:border-0">
                                                <div className="flex items-center gap-2 text-text-muted">
                                                    <span className="material-symbols-outlined text-[16px]">{icon}</span>
                                                    <span className="text-xs">{label}</span>
                                                </div>
                                                <span className={`text-sm font-bold ${highlight ? 'text-primary' : 'text-white'}`}>{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Privacidad */}
                                <div className="bg-surface-dark rounded-xl border border-border-dark p-5 shadow-sm">
                                    <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg">security</span>
                                        Privacidad
                                    </h3>
                                    <div className="space-y-3">
                                        {PRIVACY_OPTIONS.map(({ key, label }) => (
                                            <label key={key} className="flex items-start gap-3 cursor-pointer group">
                                                <div className="relative mt-0.5 shrink-0">
                                                    <input
                                                        type="checkbox"
                                                        checked={privacy[key]}
                                                        onChange={() => setPrivacy((p) => ({ ...p, [key]: !p[key] }))}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-4 h-4 rounded border border-border-dark bg-background-dark peer-checked:bg-primary peer-checked:border-primary transition-colors flex items-center justify-center">
                                                        {privacy[key] && (
                                                            <span className="material-symbols-outlined text-white text-[11px]">check</span>
                                                        )}
                                                    </div>
                                                </div>
                                                <span className="text-xs text-text-muted group-hover:text-slate-300 transition-colors leading-relaxed">
                                                    {label}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Completado progress */}
                                <div className="bg-primary/5 rounded-xl border border-primary/10 p-5">
                                    <div className="flex justify-between items-end mb-2">
                                        <h3 className="text-sm font-bold text-primary">Perfil Completado</h3>
                                        <span className="text-lg font-black text-primary">{completado}%</span>
                                    </div>
                                    <div className="w-full bg-primary/20 rounded-full h-2 mb-3">
                                        <div
                                            className="bg-primary h-2 rounded-full transition-all duration-700"
                                            style={{ width: `${completado}%` }}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        {[
                                            { field: form.nombre || form.apellido, label: 'Nombre completo' },
                                            { field: form.email, label: 'Correo electrónico' },
                                            { field: form.telefono, label: 'Teléfono de contacto' },
                                            { field: form.ubicacion, label: 'Ubicación' },
                                            { field: form.bio, label: 'Descripción personal' },
                                        ].map(({ field, label }) => (
                                            <div key={label} className="flex items-center gap-2 text-xs">
                                                <span className={`material-symbols-outlined text-sm ${field ? 'text-green-400' : 'text-slate-600'}`}>
                                                    {field ? 'check_circle' : 'radio_button_unchecked'}
                                                </span>
                                                <span className={field ? 'text-slate-300' : 'text-slate-600'}>{label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Zona de peligro */}
                                <div className="bg-red-500/5 rounded-xl border border-red-500/10 p-5">
                                    <h3 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">warning</span>
                                        Zona de Peligro
                                    </h3>
                                    <p className="text-xs text-slate-500 mb-3">
                                        Eliminar tu cuenta es una acción permanente e irreversible.
                                    </p>
                                    <button
                                        type="button"
                                        className="w-full py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-semibold transition-colors"
                                    >
                                        Eliminar mi cuenta
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* ── Action bar ── */}
                        <div className="flex justify-end gap-4 pt-6 pb-8 border-t border-border-dark">
                            {saved && (
                                <span className="flex items-center gap-2 text-green-400 text-sm font-medium mr-auto">
                                    <span className="material-symbols-outlined text-base">check_circle</span>
                                    Cambios guardados exitosamente
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => navigate('/cliente/dashboard')}
                                className="px-6 py-2.5 rounded-lg border border-border-dark text-text-muted font-medium hover:bg-surface-dark hover:text-slate-100 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2"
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
