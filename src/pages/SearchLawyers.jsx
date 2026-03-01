import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAbogados } from '../utils/store';

const AREAS = [
    'Todos', 'Derecho Civil', 'Derecho Familiar', 'Derecho Laboral',
    'Derecho Penal', 'Propiedad Intelectual', 'Derecho Inmobiliario',
    'Derecho Corporativo',
];

function Stars({ rating }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`material-symbols-outlined text-[16px] ${n <= Math.round(rating) ? 'text-yellow-400' : 'text-slate-600'}`}
                    style={{ fontVariationSettings: n <= Math.round(rating) ? "'FILL' 1" : "'FILL' 0" }}>
                    star
                </span>
            ))}
        </div>
    );
}

export default function SearchLawyers() {
    const navigate = useNavigate();
    const [abogados, setAbogados] = useState([]);
    const [search, setSearch] = useState('');
    const [area, setArea] = useState('Todos');
    const [soloDisp, setSoloDisp] = useState(false);
    const [minRating, setMinRating] = useState(0);
    const [maxPrice, setMaxPrice] = useState(5000);
    const [sortBy, setSortBy] = useState('rating');

    useEffect(() => {
        setAbogados(getAbogados());
    }, []);

    const visible = abogados
        .filter((a) => {
            const matchSearch = !search ||
                a.nombre.toLowerCase().includes(search.toLowerCase()) ||
                a.especialidades.some((e) => e.toLowerCase().includes(search.toLowerCase())) ||
                a.despacho.toLowerCase().includes(search.toLowerCase());
            const matchArea = area === 'Todos' || a.especialidades.some((e) => e.includes(area));
            const matchDisp = !soloDisp || a.disponible;
            const matchRating = a.rating >= minRating;
            return matchSearch && matchArea && matchDisp && matchRating;
        })
        .sort((a, b) => {
            if (sortBy === 'rating') return b.rating - a.rating;
            if (sortBy === 'experiencia') return parseInt(b.experiencia) - parseInt(a.experiencia);
            if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
            return 0;
        });

    const handleLimpiar = () => {
        setSearch('');
        setArea('Todos');
        setSoloDisp(false);
        setMinRating(0);
        setMaxPrice(5000);
    };

    return (
        <div className="flex flex-1 flex-col lg:flex-row max-w-[1440px] mx-auto w-full">

            {/* ── Sidebar Filters ── */}
            <aside className="hidden lg:flex flex-col w-72 flex-shrink-0 border-r border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark p-6 h-[calc(100vh-73px)] sticky top-[73px] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Filtros</h3>
                    <button onClick={handleLimpiar} className="text-sm text-primary font-medium hover:underline">Limpiar</button>
                </div>

                {/* Búsqueda rápida */}
                <div className="mb-6">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-base">search</span>
                        <input value={search} onChange={(e) => setSearch(e.target.value)}
                            placeholder="Nombre o especialidad..."
                            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-surface-border bg-slate-50 dark:bg-background-dark text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                </div>

                {/* Área */}
                <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Área del derecho</h4>
                    <div className="space-y-2">
                        {AREAS.map((a) => (
                            <label key={a} className="flex items-center gap-3 cursor-pointer group">
                                <input type="radio" name="area" checked={area === a} onChange={() => setArea(a)}
                                    className="h-4 w-4 border-slate-300 dark:border-surface-border text-primary focus:ring-primary" />
                                <span className={`text-sm transition-colors ${area === a ? 'text-primary font-semibold' : 'text-slate-600 dark:text-slate-300 group-hover:text-primary'}`}>{a}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Disponibilidad */}
                <div className="mb-6">
                    <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Solo disponibles</h4>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={soloDisp} onChange={(e) => setSoloDisp(e.target.checked)} className="sr-only peer" />
                            <div className="w-10 h-5 bg-slate-200 dark:bg-surface-border rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                        </label>
                    </div>
                </div>

                {/* Rating */}
                <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Calificación mínima</h4>
                    <div className="space-y-2">
                        {[0, 4, 4.5, 4.8].map((r) => (
                            <label key={r} className="flex items-center gap-3 cursor-pointer group">
                                <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)}
                                    className="h-4 w-4 border-slate-300 dark:border-surface-border text-primary focus:ring-primary" />
                                <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">
                                    {r === 0 ? 'Todas' : `${r}+ ★`}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            </aside>

            {/* ── Contenido principal ── */}
            <main className="flex-1 p-4 lg:p-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                            Abogados en Mérida, Yucatán
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {visible.length} abogado{visible.length !== 1 ? 's' : ''} verificado{visible.length !== 1 ? 's' : ''} disponible{visible.length !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-500">Ordenar:</span>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                            className="bg-transparent border-none text-sm font-semibold text-slate-900 dark:text-white focus:ring-0 cursor-pointer">
                            <option value="rating">Mejor valorados</option>
                            <option value="experiencia">Más experiencia</option>
                            <option value="reviews">Más reseñas</option>
                        </select>
                    </div>
                </div>

                {/* Mobile search */}
                <div className="lg:hidden mb-4">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-base">search</span>
                        <input value={search} onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar abogado o especialidad..."
                            className="w-full h-11 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                </div>

                {/* Mobile pills */}
                <div className="flex lg:hidden gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
                    {AREAS.slice(1).map((a) => (
                        <button key={a} onClick={() => setArea(area === a ? 'Todos' : a)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${area === a ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-surface-dark border border-slate-200 dark:border-surface-border text-slate-600 dark:text-slate-300'}`}>
                            {a}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {visible.length === 0 ? (
                    <div className="flex flex-col items-center py-20 gap-4 text-center">
                        <span className="material-symbols-outlined text-slate-600 text-6xl">search_off</span>
                        <p className="text-slate-400 font-bold text-lg">Sin resultados</p>
                        <p className="text-slate-500 text-sm">Intenta ajustar los filtros o buscar otro término</p>
                        <button onClick={handleLimpiar} className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                            Limpiar filtros
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {visible.map((abogado) => (
                            <div key={abogado.id} className="group flex flex-col rounded-2xl border border-slate-200 dark:border-surface-border bg-white dark:bg-surface-dark overflow-hidden hover:border-primary/50 transition-all shadow-sm hover:shadow-xl hover:shadow-primary/10">
                                {/* Foto + badges */}
                                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-border-dark">
                                    {abogado.img ? (
                                        <img src={abogado.img} alt={abogado.nombre}
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                                    ) : (
                                        <div className={`w-full h-full flex items-center justify-center ${abogado.color}`}>
                                            <span className="text-5xl font-black text-white">{abogado.iniciales}</span>
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                                        {abogado.verificado && (
                                            <div className="bg-white/90 dark:bg-black/80 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/30">
                                                <span className="material-symbols-outlined text-[14px] text-blue-500" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                                                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Verificado</span>
                                            </div>
                                        )}
                                        <div className={`self-end px-2.5 py-1 rounded-full text-[11px] font-bold ${abogado.disponible ? 'bg-green-500 text-white' : 'bg-slate-500/80 text-white'}`}>
                                            {abogado.disponible ? '● Disponible' : '● Ocupado'}
                                        </div>
                                    </div>
                                    <div className="absolute bottom-3 left-3">
                                        <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-md text-xs text-white font-medium">
                                            {abogado.experiencia} exp.
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-1">
                                                {abogado.nombre}
                                            </h3>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{abogado.despacho}</p>
                                        </div>
                                        <div className="flex flex-col items-end shrink-0 ml-2">
                                            <div className="flex items-center gap-1">
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">{abogado.rating}</span>
                                                <span className="material-symbols-outlined text-yellow-400 text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                            </div>
                                            <span className="text-[11px] text-slate-400">({abogado.reviewCount})</span>
                                        </div>
                                    </div>

                                    {/* Ubicación */}
                                    <p className="text-xs text-slate-400 flex items-center gap-1 mb-3">
                                        <span className="material-symbols-outlined text-[14px]">location_on</span>
                                        {abogado.col}, {abogado.ubicacion}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {abogado.especialidades.slice(0, 3).map((e) => (
                                            <span key={e} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-background-dark text-[11px] font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-surface-border">
                                                {e}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Tarifa */}
                                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-surface-border">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs text-slate-400">Tarifa consulta</span>
                                            <span className="text-sm font-bold text-slate-900 dark:text-white">{abogado.tarifa}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Link to={`/perfil/${abogado.id}`}
                                                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-surface-border text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-background-dark transition-colors text-center">
                                                Ver perfil
                                            </Link>
                                            <Link to={`/solicitud/nueva?abogado=${abogado.id}`}
                                                className={`flex items-center justify-center px-3 py-2 rounded-lg text-sm font-bold text-white transition-colors shadow-lg ${abogado.disponible ? 'bg-primary hover:bg-blue-700 shadow-primary/20' : 'bg-slate-400 cursor-not-allowed'}`}
                                                onClick={(e) => !abogado.disponible && e.preventDefault()}>
                                                {abogado.disponible ? 'Contratar' : 'Ocupado'}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
