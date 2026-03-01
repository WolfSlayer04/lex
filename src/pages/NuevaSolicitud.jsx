import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardSidebar from '../components/DashboardSidebar';
import {
    getAbogadoById,
    addSolicitud,
    createConversacion,
} from '../utils/store';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes', badge: 0 },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

const AREAS = [
    'Derecho Corporativo', 'Derecho Laboral', 'Propiedad Intelectual',
    'Derecho Familiar', 'Derecho Penal', 'Derecho Fiscal',
    'Derecho Inmobiliario', 'Derecho Civil', 'Derecho Mercantil',
];

const STEPS = ['Detalles del Caso', 'Revisión', 'Confirmación'];

const EMPTY = {
    titulo: '', descripcion: '', area: '',
    jurisdiccion: 'Mérida, Yucatán',
    budgetMin: '', budgetMax: '',
    urgencia: 'normal',
    partes: [''],
};

const URGENCY = [
    { val: 'normal', label: 'Normal', icon: 'schedule', cls: 'border-primary/30 bg-primary/5 text-primary', activeCls: 'border-primary bg-primary/20 text-primary' },
    { val: 'alta', label: 'Alta', icon: 'priority_high', cls: 'border-orange-500/30 bg-orange-500/5 text-orange-400', activeCls: 'border-orange-500 bg-orange-500/20 text-orange-400' },
    { val: 'critica', label: 'Crítica', icon: 'warning', cls: 'border-red-500/30 bg-red-500/5 text-red-400', activeCls: 'border-red-500 bg-red-500/20 text-red-400' },
];

export default function NuevaSolicitud() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const abogadoId = searchParams.get('abogado');

    const [abogado, setAbogado] = useState(null);
    const [step, setStep] = useState(1);
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (abogadoId) {
            const a = getAbogadoById(abogadoId);
            setAbogado(a);
        }
    }, [abogadoId]);

    const pct = Math.round((step / 3) * 100);

    const set = (field) => (e) => {
        setForm((p) => ({ ...p, [field]: e.target.value }));
        setErrors((p) => ({ ...p, [field]: undefined }));
    };

    const addParte = () => setForm((p) => ({ ...p, partes: [...p.partes, ''] }));
    const removeParte = (i) => setForm((p) => ({ ...p, partes: p.partes.filter((_, idx) => idx !== i) }));
    const setParte = (i, val) => setForm((p) => ({ ...p, partes: p.partes.map((v, idx) => (idx === i ? val : v)) }));

    const validate = () => {
        const e = {};
        if (!form.titulo.trim()) e.titulo = 'El título es requerido.';
        if (!form.descripcion.trim()) e.descripcion = 'La descripción es requerida.';
        if (!form.area) e.area = 'Selecciona un área.';
        if (!form.jurisdiccion.trim()) e.jurisdiccion = 'La jurisdicción es requerida.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleContinue = () => {
        if (step === 1 && !validate()) return;
        if (step < 3) setStep((s) => s + 1);
    };

    const handleSubmit = async () => {
        setLoading(true);
        await new Promise((r) => setTimeout(r, 900));

        const solId = `sol-${Date.now()}`;
        const convId = `conv-${Date.now()}`;
        const now = new Date();
        const fecha = now.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });

        // Crear solicitud en el store
        const nuevaSol = {
            id: solId,
            clienteId: user.id,
            clienteNombre: `${user.name} ${user.lastname || ''}`.trim(),
            abogadoId: abogado?.id || null,
            abogadoNombre: abogado?.nombre || 'Sin asignar',
            titulo: form.titulo,
            area: form.area,
            descripcion: form.descripcion,
            jurisdiccion: form.jurisdiccion,
            urgencia: form.urgencia,
            budgetMin: form.budgetMin,
            budgetMax: form.budgetMax,
            partes: form.partes.filter(Boolean),
            status: 'pending',
            date: fecha,
            createdAt: now.toISOString(),
            respuestaAbogado: null,
        };
        addSolicitud(nuevaSol);

        // Crear conversación automáticamente si hay abogado
        if (abogado) {
            const mensajeInicial = {
                id: 1,
                from: 'abogado',
                text: `Hola, he recibido su solicitud sobre "${form.titulo}". Le confirmaré mi disponibilidad en breve. ¿Me puede dar más detalles sobre el caso?`,
                time: now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
                fecha: 'Hoy',
            };
            createConversacion({
                id: convId,
                solicitudId: solId,
                clienteId: user.id,
                abogadoId: abogado.id,
                abogadoNombre: abogado.nombre,
                abogadoIniciales: abogado.iniciales,
                abogadoColor: abogado.color,
                abogadoDisponible: abogado.disponible,
                titulo: form.titulo,
                messages: [mensajeInicial],
                unreadCliente: 1,
                unreadAbogado: 0,
            });
        }

        setLoading(false);
        setDone(true);
        setTimeout(() => navigate('/cliente/solicitudes'), 2000);
    };

    if (done) {
        return (
            <div className="flex min-h-screen bg-background-dark text-slate-100">
                <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />
                <main className="flex-1 lg:ml-72 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-6 text-center px-8 max-w-md">
                        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-green-400 text-5xl">check_circle</span>
                        </div>
                        <h2 className="text-2xl font-black text-white">¡Solicitud Enviada!</h2>
                        <p className="text-slate-400">
                            Tu solicitud fue enviada a <strong className="text-white">{abogado?.nombre || 'un abogado'}</strong>.
                            {abogado ? ' Se ha creado una conversación en tu bandeja de mensajes.' : ''} Redirigiendo...
                        </p>
                        <div className="h-1 w-40 bg-border-dark rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 animate-[width_2s_ease-in-out]" style={{ width: '100%', transition: 'width 2s' }} />
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    {/* Breadcrumbs */}
                    <nav className="flex items-center text-sm font-medium text-slate-500 flex-wrap gap-1">
                        <Link to="/cliente/dashboard" className="hover:text-primary transition-colors">Inicio</Link>
                        <span className="mx-1">/</span>
                        <Link to="/cliente/solicitudes" className="hover:text-primary transition-colors">Mis Solicitudes</Link>
                        <span className="mx-1">/</span>
                        <span className="text-white">Nueva Solicitud</span>
                    </nav>

                    <div className="flex flex-col gap-1">
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">Nueva Solicitud Legal</h1>
                        <p className="text-slate-400 text-base">Describe tu caso y lo conectaremos con el abogado ideal en Mérida, Yucatán.</p>
                    </div>

                    {/* Abogado preseleccionado */}
                    {abogado && (
                        <div className="flex items-center gap-4 p-4 bg-primary/10 border border-primary/20 rounded-xl">
                            <div className={`w-10 h-10 rounded-full ${abogado.color} flex items-center justify-center font-black text-white text-sm shrink-0`}>
                                {abogado.iniciales}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-white">{abogado.nombre}</p>
                                <p className="text-xs text-slate-400">{abogado.especialidades?.join(' · ')} · {abogado.tarifa}</p>
                            </div>
                            <Link to="/buscar" className="text-xs text-primary hover:text-blue-400 font-semibold transition-colors shrink-0">
                                Cambiar →
                            </Link>
                        </div>
                    )}

                    {/* Progress */}
                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                            <p className="text-white text-sm font-medium">Paso {step} de 3: <span className="text-slate-400">{STEPS[step - 1]}</span></p>
                            <span className="text-sm text-slate-400">{pct}%</span>
                        </div>
                        <div className="w-full h-2 bg-surface-dark rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                        </div>
                        <div className="flex gap-3 mt-1">
                            {STEPS.map((s, i) => (
                                <div key={s} className="flex items-center gap-2">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black transition-colors ${i + 1 < step ? 'bg-green-500 text-white' : i + 1 === step ? 'bg-primary text-white' : 'bg-border-dark text-slate-500'}`}>
                                        {i + 1 < step ? <span className="material-symbols-outlined text-[14px]">check</span> : i + 1}
                                    </div>
                                    <span className={`text-xs hidden sm:block ${i + 1 === step ? 'text-white font-semibold' : 'text-slate-500'}`}>{s}</span>
                                    {i < 2 && <span className="text-slate-700 text-xs">─</span>}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ─── STEP 1: Formulario ─── */}
                    {step === 1 && (
                        <div className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
                            <div className="p-6 md:p-8 flex flex-col gap-8">

                                {/* Información General */}
                                <section className="flex flex-col gap-5">
                                    <div className="flex items-center gap-3 pb-3 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">edit_document</span>
                                        <h3 className="text-lg font-bold text-white">Información General</h3>
                                    </div>

                                    {/* Título */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                            Título de la Solicitud <span className="text-red-400">*</span>
                                        </label>
                                        <input value={form.titulo} onChange={set('titulo')}
                                            placeholder="Ej: Contrato de arrendamiento local comercial Centro Mérida"
                                            className={`w-full h-11 px-4 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${errors.titulo ? 'border-red-500' : 'border-border-dark focus:border-primary'}`} />
                                        {errors.titulo && <p className="text-red-400 text-xs mt-1">{errors.titulo}</p>}
                                    </div>

                                    {/* Descripción */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                            Descripción del Caso <span className="text-red-400">*</span>
                                        </label>
                                        <textarea value={form.descripcion} onChange={set('descripcion')} rows={5}
                                            placeholder="Describe tu situación legal con el mayor detalle posible. Incluye fechas, montos, partes involucradas, etc."
                                            className={`w-full px-4 py-3 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors resize-none ${errors.descripcion ? 'border-red-500' : 'border-border-dark focus:border-primary'}`} />
                                        {errors.descripcion && <p className="text-red-400 text-xs mt-1">{errors.descripcion}</p>}
                                    </div>

                                    {/* Área + Jurisdicción */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                                Área Legal <span className="text-red-400">*</span>
                                            </label>
                                            <select value={form.area} onChange={set('area')}
                                                className={`w-full h-11 px-4 rounded-lg border bg-background-dark text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors appearance-none ${errors.area ? 'border-red-500' : 'border-border-dark focus:border-primary'}`}>
                                                <option value="">Seleccionar área...</option>
                                                {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                                            </select>
                                            {errors.area && <p className="text-red-400 text-xs mt-1">{errors.area}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                                Jurisdicción <span className="text-red-400">*</span>
                                            </label>
                                            <input value={form.jurisdiccion} onChange={set('jurisdiccion')}
                                                placeholder="Mérida, Yucatán"
                                                className={`w-full h-11 px-4 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${errors.jurisdiccion ? 'border-red-500' : 'border-border-dark focus:border-primary'}`} />
                                            {errors.jurisdiccion && <p className="text-red-400 text-xs mt-1">{errors.jurisdiccion}</p>}
                                        </div>
                                    </div>
                                </section>

                                {/* Urgency */}
                                <section className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 pb-3 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">priority_high</span>
                                        <h3 className="text-lg font-bold text-white">Nivel de Urgencia</h3>
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {URGENCY.map((u) => (
                                            <button key={u.val} type="button" onClick={() => setForm((p) => ({ ...p, urgencia: u.val }))}
                                                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${form.urgencia === u.val ? u.activeCls : 'border-border-dark bg-background-dark hover:border-slate-600'}`}>
                                                <span className="material-symbols-outlined text-2xl">{u.icon}</span>
                                                <span className="text-sm font-bold">{u.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </section>

                                {/* Presupuesto */}
                                <section className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 pb-3 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">payments</span>
                                        <h3 className="text-lg font-bold text-white">Presupuesto (MXN)</h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Mínimo</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                                <input type="number" value={form.budgetMin} onChange={set('budgetMin')} placeholder="0"
                                                    className="w-full h-11 pl-7 pr-4 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Máximo</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                                <input type="number" value={form.budgetMax} onChange={set('budgetMax')} placeholder="Sin límite"
                                                    className="w-full h-11 pl-7 pr-4 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" />
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Partes involucradas */}
                                <section className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 pb-3 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">group</span>
                                        <h3 className="text-lg font-bold text-white">Partes Involucradas</h3>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        {form.partes.map((p, i) => (
                                            <div key={i} className="flex gap-2">
                                                <input value={p} onChange={(e) => setParte(i, e.target.value)}
                                                    placeholder={`Persona o empresa ${i + 1}`}
                                                    className="flex-1 h-11 px-4 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" />
                                                {form.partes.length > 1 && (
                                                    <button type="button" onClick={() => removeParte(i)}
                                                        className="h-11 px-3 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors">
                                                        <span className="material-symbols-outlined text-base">delete</span>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                        <button type="button" onClick={addParte}
                                            className="flex items-center gap-2 text-sm text-primary hover:text-blue-400 font-semibold transition-colors w-fit">
                                            <span className="material-symbols-outlined text-base">add_circle</span>
                                            Agregar parte
                                        </button>
                                    </div>
                                </section>
                            </div>

                            <div className="flex justify-end gap-3 p-6 border-t border-border-dark bg-background-dark/50">
                                <Link to="/cliente/solicitudes" className="px-5 py-2.5 rounded-lg border border-border-dark text-slate-400 text-sm font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                    Cancelar
                                </Link>
                                <button onClick={handleContinue}
                                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20">
                                    Continuar
                                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ─── STEP 2: Revisión ─── */}
                    {step === 2 && (
                        <div className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
                            <div className="p-6 md:p-8">
                                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">fact_check</span>
                                    Revisa tu solicitud
                                </h3>

                                {abogado && (
                                    <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-xl mb-6">
                                        <div className={`w-10 h-10 rounded-full ${abogado.color} flex items-center justify-center font-black text-white text-sm`}>
                                            {abogado.iniciales}
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-bold">Enviando a: {abogado.nombre}</p>
                                            <p className="text-slate-400 text-xs">{abogado.despacho} · {abogado.ubicacion}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-background-dark rounded-xl border border-border-dark p-6 space-y-4">
                                    {[
                                        { label: 'Título', val: form.titulo },
                                        { label: 'Área Legal', val: form.area },
                                        { label: 'Jurisdicción', val: form.jurisdiccion },
                                        { label: 'Urgencia', val: form.urgencia.charAt(0).toUpperCase() + form.urgencia.slice(1) },
                                        { label: 'Presupuesto', val: form.budgetMin || form.budgetMax ? `$${form.budgetMin || 0} – $${form.budgetMax || '∞'} MXN` : 'No especificado' },
                                        { label: 'Partes', val: form.partes.filter(Boolean).join(', ') || 'No especificadas' },
                                    ].map(({ label, val }) => (
                                        <div key={label} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 pb-3 border-b border-border-dark/60 last:border-0 last:pb-0">
                                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider w-28 shrink-0 mt-0.5">{label}</span>
                                            <span className="text-slate-200 text-sm">{val}</span>
                                        </div>
                                    ))}
                                    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider w-28 shrink-0 mt-0.5">Descripción</span>
                                        <span className="text-slate-200 text-sm leading-relaxed">{form.descripcion}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center gap-3 p-6 border-t border-border-dark bg-background-dark/50">
                                <button onClick={() => setStep(1)} className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border-dark text-slate-400 text-sm font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-base">arrow_back</span>
                                    Regresar
                                </button>
                                <button onClick={handleContinue} className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20">
                                    Todo listo, continuar
                                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ─── STEP 3: Confirmación ─── */}
                    {step === 3 && (
                        <div className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
                            <div className="p-6 md:p-8 text-center flex flex-col items-center gap-6">
                                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary text-4xl">send</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Todo listo para enviar</h3>
                                    <p className="text-slate-400 text-sm max-w-md">
                                        {abogado
                                            ? `Tu solicitud se enviará directamente a ${abogado.nombre}. Se creará una conversación en Mensajes para que puedan coordinar.`
                                            : 'Tu solicitud será registrada. Puedes agregarla a tu panel de solicitudes.'}
                                    </p>
                                </div>

                                {/* Términos */}
                                <div className="w-full bg-background-dark rounded-xl border border-border-dark p-4 text-left">
                                    <div className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-base mt-0.5">shield</span>
                                        <div className="text-xs text-slate-400 leading-relaxed">
                                            Al enviar, confirmas que los datos proporcionados son verídicos y aceptas que el abogado seleccionado puede contactarte para coordinar la consulta. La información es confidencial y está protegida.
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center gap-3 p-6 border-t border-border-dark bg-background-dark/50">
                                <button onClick={() => setStep(2)} className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border-dark text-slate-400 text-sm font-semibold hover:bg-border-dark hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-base">arrow_back</span>
                                    Regresar
                                </button>
                                <button onClick={handleSubmit} disabled={loading}
                                    className="flex items-center gap-2 px-7 py-2.5 rounded-lg bg-green-500 text-white text-sm font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-900/30 disabled:opacity-70">
                                    {loading ? (
                                        <>
                                            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                            Enviando...
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-symbols-outlined text-base">send</span>
                                            Enviar Solicitud
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
