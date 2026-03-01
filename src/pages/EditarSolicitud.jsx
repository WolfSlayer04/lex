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

const BASE_SOLICITUDES = [
    { id: 101, title: 'Divorcio Mutuo Acuerdo', area: 'Derecho Familiar', urgencia: 'normal', jurisdiccion: 'Ciudad de México, CDMX', budgetMin: '5000', budgetMax: '15000', descripcion: 'Proceso de divorcio de mutuo acuerdo.', partes: ['María González'] },
    { id: 102, title: 'Contrato de Arrendamiento', area: 'Derecho Inmobiliario', urgencia: 'alta', jurisdiccion: 'Guadalajara, Jalisco', budgetMin: '3000', budgetMax: '8000', descripcion: 'Revisión y redacción de contrato.', partes: ['Inmobiliaria del Bajío S.A.'] },
    { id: 103, title: 'Consulta Laboral', area: 'Derecho Laboral', urgencia: 'critica', jurisdiccion: 'Monterrey, Nuevo León', budgetMin: '', budgetMax: '', descripcion: 'Consulta sobre derechos laborales tras despido.', partes: ['Tech Solutions S. de R.L.'] },
];

const AREAS = [
    'Derecho Corporativo', 'Derecho Laboral', 'Propiedad Intelectual',
    'Derecho de Familia', 'Derecho Penal', 'Derecho Fiscal',
    'Derecho Inmobiliario', 'Derecho Civil', 'Derecho Mercantil',
];

const URGENCY = [
    { val: 'normal', label: 'Normal', checked: 'bg-primary/20 border-primary text-primary', hover: 'hover:border-primary/50' },
    { val: 'alta', label: 'Alta', checked: 'bg-orange-500/20 border-orange-500 text-orange-400', hover: 'hover:border-orange-500/50' },
    { val: 'critica', label: 'Crítica', checked: 'bg-red-500/20 border-red-500 text-red-400', hover: 'hover:border-red-500/50' },
];

export default function EditarSolicitud() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [original, setOriginal] = useState(null);
    const [form, setForm] = useState(null);
    const [errors, setErrors] = useState({});
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('solicitudes') || '[]');
        const all = [...stored, ...BASE_SOLICITUDES];
        const found = all.find((s) => String(s.id) === String(id));
        if (found) {
            setOriginal(found);
            setForm({
                titulo: found.title || '',
                descripcion: found.descripcion || '',
                area: found.area || '',
                jurisdiccion: found.jurisdiccion || '',
                budgetMin: found.budgetMin || '',
                budgetMax: found.budgetMax || '',
                urgencia: found.urgencia || 'normal',
                partes: found.partes?.length ? found.partes : [''],
            });
        }
    }, [id]);

    if (!form) {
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
        if (!form.area) e.area = 'Selecciona un área de práctica.';
        if (!form.jurisdiccion.trim()) e.jurisdiccion = 'Ingresa la jurisdicción.';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const stored = JSON.parse(localStorage.getItem('solicitudes') || '[]');
        const exists = stored.find((s) => String(s.id) === String(id));

        const updated = {
            ...(original || {}),
            id: Number(id) || id,
            title: form.titulo,
            descripcion: form.descripcion,
            area: form.area,
            jurisdiccion: form.jurisdiccion,
            budgetMin: form.budgetMin,
            budgetMax: form.budgetMax,
            urgencia: form.urgencia,
            partes: form.partes.filter(Boolean),
            status: original?.status || 'pending',
            date: original?.date || new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }),
        };

        let newStored;
        if (exists) {
            newStored = stored.map((s) => (String(s.id) === String(id) ? updated : s));
        } else {
            newStored = [updated, ...stored];
        }
        localStorage.setItem('solicitudes', JSON.stringify(newStored));

        setSaved(true);
        setTimeout(() => navigate('/cliente/solicitudes'), 1800);
    };

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <form onSubmit={handleSave}>
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">

                        {/* Breadcrumb */}
                        <nav className="flex items-center text-sm text-slate-500 font-medium gap-2">
                            <Link to="/cliente/dashboard" className="hover:text-primary transition-colors">Inicio</Link>
                            <span>/</span>
                            <Link to="/cliente/solicitudes" className="hover:text-primary transition-colors">Mis Solicitudes</Link>
                            <span>/</span>
                            <span className="text-white truncate max-w-xs">{original?.title}</span>
                            <span>/</span>
                            <span className="text-slate-400">Editar</span>
                        </nav>

                        {/* Header */}
                        <div className="flex flex-col gap-1">
                            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">Editar Solicitud</h1>
                            <p className="text-slate-400 text-sm">Actualiza los detalles de tu solicitud legal.</p>
                        </div>

                        {/* Form Card */}
                        <div className="bg-surface-dark rounded-xl border border-border-dark shadow-sm overflow-hidden">
                            <div className="p-6 md:p-8 flex flex-col gap-7">

                                {/* Información General */}
                                <section className="flex flex-col gap-5">
                                    <div className="flex items-center gap-3 pb-2 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">edit_document</span>
                                        <h3 className="text-base font-bold text-white">Información General</h3>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                            Título <span className="text-red-400">*</span>
                                        </label>
                                        <input
                                            value={form.titulo}
                                            onChange={set('titulo')}
                                            className={`w-full px-4 h-12 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${errors.titulo ? 'border-red-500/60' : 'border-border-dark'}`}
                                        />
                                        {errors.titulo && <p className="text-xs text-red-400 mt-1">{errors.titulo}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                            Descripción Detallada <span className="text-red-400">*</span>
                                        </label>
                                        <textarea
                                            value={form.descripcion}
                                            onChange={set('descripcion')}
                                            rows={4}
                                            className={`w-full p-4 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y transition-colors ${errors.descripcion ? 'border-red-500/60' : 'border-border-dark'}`}
                                        />
                                        {errors.descripcion && <p className="text-xs text-red-400 mt-1">{errors.descripcion}</p>}
                                    </div>
                                </section>

                                {/* Clasificación */}
                                <section className="flex flex-col gap-5">
                                    <div className="flex items-center gap-3 pb-2 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">category</span>
                                        <h3 className="text-base font-bold text-white">Clasificación y Jurisdicción</h3>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                                Área de Práctica <span className="text-red-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <select
                                                    value={form.area}
                                                    onChange={set('area')}
                                                    className={`w-full h-12 px-4 pr-10 rounded-lg border bg-background-dark text-white focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none transition-colors ${errors.area ? 'border-red-500/60' : 'border-border-dark'}`}
                                                >
                                                    <option value="">Seleccione un área</option>
                                                    {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                                                </select>
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-slate-500 text-lg">expand_more</span>
                                            </div>
                                            {errors.area && <p className="text-xs text-red-400 mt-1">{errors.area}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                                Jurisdicción <span className="text-red-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-lg">location_on</span>
                                                <input
                                                    value={form.jurisdiccion}
                                                    onChange={set('jurisdiccion')}
                                                    placeholder="Ciudad, Estado o País"
                                                    className={`w-full h-12 pl-10 pr-4 rounded-lg border bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors ${errors.jurisdiccion ? 'border-red-500/60' : 'border-border-dark'}`}
                                                />
                                            </div>
                                            {errors.jurisdiccion && <p className="text-xs text-red-400 mt-1">{errors.jurisdiccion}</p>}
                                        </div>
                                    </div>
                                </section>

                                {/* Presupuesto + Urgencia */}
                                <section className="flex flex-col gap-5">
                                    <div className="flex items-center gap-3 pb-2 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">payments</span>
                                        <h3 className="text-base font-bold text-white">Presupuesto y Urgencia</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">Rango de Presupuesto (MXN)</label>
                                            <div className="flex items-center gap-2">
                                                <div className="relative flex-1">
                                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                                    <input value={form.budgetMin} onChange={set('budgetMin')} placeholder="Mín" type="number"
                                                        className="w-full h-11 pl-7 pr-3 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                                </div>
                                                <span className="text-slate-500">—</span>
                                                <div className="relative flex-1">
                                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
                                                    <input value={form.budgetMax} onChange={set('budgetMax')} placeholder="Máx" type="number"
                                                        className="w-full h-11 pl-7 pr-3 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-300 mb-1.5">Nivel de Urgencia</label>
                                            <div className="flex gap-2">
                                                {URGENCY.map(({ val, label, checked, hover }) => (
                                                    <button key={val} type="button" onClick={() => setForm((p) => ({ ...p, urgencia: val }))}
                                                        className={`flex-1 h-11 rounded-lg border text-sm font-semibold transition-all ${form.urgencia === val ? checked : `border-border-dark bg-background-dark text-slate-500 ${hover}`}`}>
                                                        {label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Partes involucradas */}
                                <section className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 pb-2 border-b border-border-dark">
                                        <span className="material-symbols-outlined text-primary">gavel</span>
                                        <h3 className="text-base font-bold text-white">Partes Involucradas</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {form.partes.map((parte, i) => (
                                            <div key={i} className="flex gap-2">
                                                <input value={parte} onChange={(e) => setParte(i, e.target.value)} placeholder="Nombre completo o razón social"
                                                    className="flex-1 h-11 px-4 rounded-lg border border-border-dark bg-background-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" />
                                                {form.partes.length > 1 && (
                                                    <button type="button" onClick={() => removeParte(i)} className="p-2 text-slate-500 hover:text-red-400 transition-colors">
                                                        <span className="material-symbols-outlined text-lg">close</span>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                        <button type="button" onClick={addParte} className="flex items-center gap-2 text-sm font-bold text-primary hover:text-blue-400 transition-colors">
                                            <span className="material-symbols-outlined text-lg">add_circle</span>
                                            Agregar otra parte
                                        </button>
                                    </div>
                                </section>
                            </div>

                            {/* Footer */}
                            <div className={`p-6 border-t border-border-dark flex flex-col-reverse sm:flex-row justify-between gap-3 ${saved ? 'bg-green-500/5' : 'bg-background-dark/60'}`}>
                                {saved ? (
                                    <span className="flex items-center gap-2 text-green-400 text-sm font-bold">
                                        <span className="material-symbols-outlined text-lg">check_circle</span>
                                        Cambios guardados — redirigiendo...
                                    </span>
                                ) : (
                                    <Link to="/cliente/solicitudes"
                                        className="px-6 py-2.5 rounded-lg border border-border-dark text-slate-300 font-bold hover:bg-surface-dark transition-all text-center">
                                        Cancelar
                                    </Link>
                                )}
                                <button type="submit" disabled={saved}
                                    className="px-8 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                                    <span className="material-symbols-outlined text-[20px]">save</span>
                                    Guardar Cambios
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
}
