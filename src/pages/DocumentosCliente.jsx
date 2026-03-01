import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardSidebar from '../components/DashboardSidebar';

const CLIENT_NAV = [
    { icon: 'home', label: 'Inicio', to: '/cliente/dashboard' },
    { icon: 'description', label: 'Mis Solicitudes', to: '/cliente/solicitudes' },
    { icon: 'chat', label: 'Mensajes', to: '/cliente/mensajes', badge: 2 },
    { icon: 'folder', label: 'Documentos', to: '/cliente/documentos' },
    { icon: 'person', label: 'Perfil', to: '/cliente/perfil' },
];

// ─── Documentos del expediente (contexto Mérida, Yucatán) ───────────────
const DOCUMENTOS = [
    {
        id: 'd1',
        nombre: 'Contrato de Arrendamiento Comercial v2.pdf',
        tipo: 'pdf',
        tamaño: '1.2 MB',
        fecha: '01 Mar 2026',
        caso: 'Contrato de Arrendamiento',
        abogado: 'Lic. Roberto Martínez Góngora',
        estado: 'firmado',
        categoria: 'Contrato',
    },
    {
        id: 'd2',
        nombre: 'Acta de Matrimonio Notariada.pdf',
        tipo: 'pdf',
        tamaño: '548 KB',
        fecha: '28 Feb 2026',
        caso: 'Divorcio Mutuo Acuerdo',
        abogado: 'Lic. Ana Patricia Uc Herrera',
        estado: 'pendiente',
        categoria: 'Identificación',
    },
    {
        id: 'd3',
        nombre: 'Convenio de Divorcio Borrador.docx',
        tipo: 'doc',
        tamaño: '234 KB',
        fecha: '27 Feb 2026',
        caso: 'Divorcio Mutuo Acuerdo',
        abogado: 'Lic. Ana Patricia Uc Herrera',
        estado: 'revision',
        categoria: 'Convenio',
    },
    {
        id: 'd4',
        nombre: 'Escrituras Local Comercial Centro Mérida.pdf',
        tipo: 'pdf',
        tamaño: '3.8 MB',
        fecha: '25 Feb 2026',
        caso: 'Contrato de Arrendamiento',
        abogado: 'Lic. Roberto Martínez Góngora',
        estado: 'firmado',
        categoria: 'Propiedad',
    },
    {
        id: 'd5',
        nombre: 'Identificación Oficial INE.jpg',
        tipo: 'img',
        tamaño: '2.1 MB',
        fecha: '24 Feb 2026',
        caso: 'Divorcio Mutuo Acuerdo',
        abogado: 'Lic. Ana Patricia Uc Herrera',
        estado: 'firmado',
        categoria: 'Identificación',
    },
    {
        id: 'd6',
        nombre: 'Comprobante de Domicilio CFE.pdf',
        tipo: 'pdf',
        tamaño: '320 KB',
        fecha: '24 Feb 2026',
        caso: 'Contrato de Arrendamiento',
        abogado: 'Lic. Roberto Martínez Góngora',
        estado: 'firmado',
        categoria: 'Identificación',
    },
    {
        id: 'd7',
        nombre: 'Propuesta de Honorarios - Martínez.pdf',
        tipo: 'pdf',
        tamaño: '180 KB',
        fecha: '23 Feb 2026',
        caso: 'Contrato de Arrendamiento',
        abogado: 'Lic. Roberto Martínez Góngora',
        estado: 'firmado',
        categoria: 'Honorarios',
    },
];

const TIPO_ICON = {
    pdf: { icon: 'picture_as_pdf', color: 'text-red-400', bg: 'bg-red-500/10' },
    doc: { icon: 'description', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    img: { icon: 'image', color: 'text-green-400', bg: 'bg-green-500/10' },
    xls: { icon: 'table_chart', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
};

const ESTADO_BADGE = {
    firmado: { label: 'Firmado', classes: 'bg-green-500/10 text-green-400 border-green-500/20' },
    pendiente: { label: 'Pendiente', classes: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' },
    revision: { label: 'En revisión', classes: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
};

const CATEGORIAS = ['Todos', 'Contrato', 'Identificación', 'Convenio', 'Propiedad', 'Honorarios'];

export default function DocumentosCliente() {
    const [filtro, setFiltro] = useState('Todos');
    const [search, setSearch] = useState('');
    const [vista, setVista] = useState('grid'); // grid | list
    const [preview, setPreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploaded, setUploaded] = useState(false);

    const visible = DOCUMENTOS.filter((d) => {
        const matchCat = filtro === 'Todos' || d.categoria === filtro;
        const matchS = !search || d.nombre.toLowerCase().includes(search.toLowerCase()) || d.caso.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchS;
    });

    const handleUpload = () => {
        setUploading(true);
        setTimeout(() => {
            setUploading(false);
            setUploaded(true);
            setTimeout(() => setUploaded(false), 3000);
        }, 1800);
    };

    const totalSize = DOCUMENTOS.reduce((s, d) => {
        const n = parseFloat(d.tamaño);
        const u = d.tamaño.includes('MB') ? n : n / 1024;
        return s + u;
    }, 0);

    return (
        <div className="flex min-h-screen bg-background-dark text-slate-100">
            <DashboardSidebar navItems={CLIENT_NAV} subtitle="Panel del Cliente" />

            {/* Preview modal */}
            {preview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-lg">
                        <div className="p-5 flex flex-col gap-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2.5 rounded-xl ${TIPO_ICON[preview.tipo]?.bg}`}>
                                        <span className={`material-symbols-outlined text-2xl ${TIPO_ICON[preview.tipo]?.color}`}>
                                            {TIPO_ICON[preview.tipo]?.icon}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-sm">{preview.nombre}</p>
                                        <p className="text-xs text-slate-400">{preview.tamaño} · {preview.fecha}</p>
                                    </div>
                                </div>
                                <button onClick={() => setPreview(null)} className="p-1 text-slate-500 hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>

                            <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 flex flex-col gap-2">
                                {[
                                    { label: 'Caso', val: preview.caso },
                                    { label: 'Abogado', val: preview.abogado },
                                    { label: 'Categoría', val: preview.categoria },
                                    { label: 'Estado', val: ESTADO_BADGE[preview.estado]?.label },
                                ].map(({ label, val }) => (
                                    <div key={label} className="flex justify-between text-sm">
                                        <span className="text-slate-500">{label}</span>
                                        <span className="text-white font-medium">{val}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button onClick={() => setPreview(null)}
                                    className="flex-1 py-2.5 border border-slate-700 text-slate-400 rounded-lg font-semibold text-sm hover:bg-slate-800 hover:text-white transition-colors">
                                    Cerrar
                                </button>
                                <button className="flex-1 py-2.5 bg-primary text-white rounded-lg font-bold text-sm hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors">
                                    <span className="material-symbols-outlined text-base">download</span>
                                    Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <main className="flex-1 lg:ml-72 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Documentos</h1>
                            <p className="text-slate-400 mt-1">
                                Expediente digital de tus casos · {DOCUMENTOS.length} archivos · {totalSize.toFixed(1)} MB
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {uploaded && (
                                <span className="flex items-center gap-1.5 text-green-400 text-sm font-semibold">
                                    <span className="material-symbols-outlined text-base">check_circle</span>
                                    Documento agregado
                                </span>
                            )}
                            <label className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-sm cursor-pointer transition-all ${uploading ? 'bg-primary/60 text-white cursor-wait' : 'bg-primary text-white hover:bg-blue-700 shadow-lg shadow-blue-900/20'}`}>
                                {uploading
                                    ? <><span className="material-symbols-outlined text-base animate-spin">progress_activity</span>Subiendo...</>
                                    : <><span className="material-symbols-outlined text-base">upload_file</span>Subir documento</>}
                                <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" className="hidden" onChange={handleUpload} />
                            </label>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { label: 'Total', val: DOCUMENTOS.length, color: 'text-white', icon: 'folder' },
                            { label: 'Firmados', val: DOCUMENTOS.filter((d) => d.estado === 'firmado').length, color: 'text-green-400', icon: 'task_alt' },
                            { label: 'En revisión', val: DOCUMENTOS.filter((d) => d.estado === 'revision').length, color: 'text-blue-400', icon: 'rate_review' },
                            { label: 'Pendientes', val: DOCUMENTOS.filter((d) => d.estado === 'pendiente').length, color: 'text-yellow-400', icon: 'hourglass_top' },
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

                    {/* Search + Filtros + Vista */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-lg">search</span>
                            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar documento o caso..."
                                className="w-full h-11 pl-10 pr-4 rounded-lg border border-border-dark bg-surface-dark text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" />
                        </div>
                        <div className="flex gap-1 bg-surface-dark border border-border-dark rounded-lg p-1 overflow-x-auto">
                            {CATEGORIAS.map((c) => (
                                <button key={c} onClick={() => setFiltro(c)}
                                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${filtro === c ? 'bg-primary text-white' : 'text-slate-400 hover:text-white hover:bg-border-dark'}`}>
                                    {c}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-1 bg-surface-dark border border-border-dark rounded-lg p-1 shrink-0">
                            {[{ v: 'grid', icon: 'grid_view' }, { v: 'list', icon: 'view_list' }].map(({ v, icon }) => (
                                <button key={v} onClick={() => setVista(v)}
                                    className={`p-1.5 rounded-md transition-colors ${vista === v ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}>
                                    <span className="material-symbols-outlined text-lg">{icon}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Documentos */}
                    {visible.length === 0 ? (
                        <div className="flex flex-col items-center py-20 gap-4 text-center">
                            <span className="material-symbols-outlined text-slate-700 text-6xl">folder_off</span>
                            <p className="text-slate-400 font-bold">Sin documentos en esta categoría</p>
                        </div>
                    ) : vista === 'grid' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {visible.map((doc) => {
                                const ti = TIPO_ICON[doc.tipo] || TIPO_ICON.pdf;
                                const eb = ESTADO_BADGE[doc.estado];
                                return (
                                    <button key={doc.id} onClick={() => setPreview(doc)}
                                        className="bg-surface-dark rounded-xl border border-border-dark hover:border-primary/40 p-5 text-left transition-all hover:shadow-lg hover:shadow-primary/5 group flex flex-col gap-4">
                                        <div className="flex items-start justify-between">
                                            <div className={`p-3 rounded-xl ${ti.bg} group-hover:scale-105 transition-transform`}>
                                                <span className={`material-symbols-outlined text-2xl ${ti.color}`}
                                                    style={{ fontVariationSettings: "'FILL' 1" }}>
                                                    {ti.icon}
                                                </span>
                                            </div>
                                            <span className={`text-xs font-medium px-2 py-1 rounded-full border ${eb.classes}`}>{eb.label}</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white line-clamp-2 leading-snug">{doc.nombre}</p>
                                            <p className="text-xs text-primary mt-1">{doc.caso}</p>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-slate-500 mt-auto pt-2 border-t border-border-dark/60">
                                            <span>{doc.tamaño}</span>
                                            <span>{doc.fecha}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
                            <div className="px-5 py-3 grid grid-cols-12 gap-3 border-b border-border-dark text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                <div className="col-span-5">Nombre</div>
                                <div className="col-span-3">Caso</div>
                                <div className="col-span-2">Estado</div>
                                <div className="col-span-2 text-right">Tamaño · Fecha</div>
                            </div>
                            {visible.map((doc) => {
                                const ti = TIPO_ICON[doc.tipo] || TIPO_ICON.pdf;
                                const eb = ESTADO_BADGE[doc.estado];
                                return (
                                    <button key={doc.id} onClick={() => setPreview(doc)}
                                        className="w-full px-5 py-3.5 grid grid-cols-12 gap-3 items-center border-b border-border-dark/60 last:border-0 hover:bg-border-dark/30 transition-colors text-left">
                                        <div className="col-span-5 flex items-center gap-3 min-w-0">
                                            <div className={`p-1.5 rounded-lg shrink-0 ${ti.bg}`}>
                                                <span className={`material-symbols-outlined text-base ${ti.color}`}
                                                    style={{ fontVariationSettings: "'FILL' 1" }}>
                                                    {ti.icon}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-white truncate">{doc.nombre}</p>
                                        </div>
                                        <div className="col-span-3">
                                            <p className="text-xs text-primary truncate">{doc.caso}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${eb.classes}`}>{eb.label}</span>
                                        </div>
                                        <div className="col-span-2 text-right">
                                            <p className="text-xs text-slate-500">{doc.tamaño}</p>
                                            <p className="text-xs text-slate-600">{doc.fecha}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Nota de seguridad */}
                    <div className="flex items-start gap-3 p-4 bg-green-500/5 border border-green-500/20 rounded-xl">
                        <span className="material-symbols-outlined text-green-400 text-lg shrink-0">verified_user</span>
                        <div>
                            <p className="text-sm font-semibold text-white">Expediente digital protegido</p>
                            <p className="text-xs text-slate-400 mt-0.5">
                                Todos los documentos están cifrados y accesibles únicamente por ti y el abogado asignado a cada caso.
                                Almacenado con estándares de seguridad conforme a la Ley Federal de Protección de Datos Personales en México.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
