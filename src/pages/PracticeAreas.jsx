import React from 'react';
import { Link } from 'react-router-dom';

function PracticeAreas() {
    const areas = [
        { id: 1, name: 'Derecho de Familia', icon: 'family_restroom', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', desc: 'Divorcios, custodias, pensiones, adopciones' },
        { id: 2, name: 'Derecho Laboral', icon: 'work', color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400', desc: 'Despidos, ERTEs, acoso laboral, incapacidades' },
        { id: 3, name: 'Derecho Penal', icon: 'gavel', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400', desc: 'Delitos, faltas, asistencia al detenido, juicios' },
        { id: 4, name: 'Inmobiliario', icon: 'real_estate_agent', color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400', desc: 'Compraventas, alquileres, desahucios, hipotecas' },
        { id: 5, name: 'Derecho Mercantil', icon: 'storefront', color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400', desc: 'Creación de empresas, concursos, contratos' },
        { id: 6, name: 'Extranjería', icon: 'flight', color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400', desc: 'Nacionalidad, visados, permisos de residencia' },
        { id: 7, name: 'Accidentes de Tráfico', icon: 'car_crash', color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400', desc: 'Indemnizaciones, lesiones, reclamaciones' },
        { id: 8, name: 'Herencias y Sucesiones', icon: 'history_edu', color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', desc: 'Testamentos, legítimas, impuestos, donaciones' },
        { id: 9, name: 'Derecho Fiscal', icon: 'account_balance_wallet', color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400', desc: 'Impuestos, reclamaciones a Hacienda, IRPF' },
        { id: 10, name: 'Nuevas Tecnologías', icon: 'devices', color: 'bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400', desc: 'Protección de datos, comercio electrónico, delitos informáticos' },
        { id: 11, name: 'Propiedad Intelectual', icon: 'copyright', color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400', desc: 'Patentes, marcas, derechos de autor' },
        { id: 12, name: 'Derecho Bancario', icon: 'account_balance', color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400', desc: 'Cláusulas suelo, tarjetas revolving, gastos hipotecarios' }
    ];

    return (
        <div className="flex flex-col items-center w-full grow bg-background-light dark:bg-background-dark pb-20">
            {/* Header Section */}
            <section className="w-full bg-primary/5 dark:bg-surface-dark py-16 px-4 md:px-8 border-b border-slate-200 dark:border-surface-border">
                <div className="max-w-5xl mx-auto text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                        Áreas de Práctica Legal
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Encuentra al abogado especialista exacto para tu problema. Contamos con profesionales altamente cualificados en todas las ramas del derecho.
                    </p>
                    <div className="max-w-md mx-auto relative mt-8">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </div>
                        <input
                            type="text"
                            placeholder="Buscar un área legal..."
                            className="w-full rounded-xl border border-slate-300 dark:border-surface-border bg-white dark:bg-background-dark py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* Grid Section */}
            <section className="w-full max-w-7xl px-4 md:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {areas.map((area) => (
                        <Link
                            key={area.id}
                            to="/buscar"
                            className="group flex flex-col p-6 rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-surface-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                        >
                            <div className={`h-14 w-14 flex items-center justify-center rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110 ${area.color}`}>
                                <span className="material-symbols-outlined text-3xl">{area.icon}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                                {area.name}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                {area.desc}
                            </p>
                            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center text-sm font-semibold text-primary">
                                Buscar especialistas <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA Help */}
            <section className="w-full max-w-4xl px-4 mx-auto">
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 dark:from-surface-dark dark:to-background-dark border border-slate-800 p-8 md:p-12 text-center flex flex-col items-center">
                    <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center text-white mb-6">
                        <span className="material-symbols-outlined text-3xl">contact_support</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        ¿No estás seguro de qué área necesitas?
                    </h2>
                    <p className="text-slate-300 mb-8 max-w-xl">
                        Cuéntanos tu caso brevemente y nuestro sistema te emparejará automáticamente con los abogados más adecuados para resolver tu problema legal.
                    </p>
                    <Link to="/registro" className="inline-block bg-primary hover:bg-primary-light text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-primary/30 transition-all hover:scale-105">
                        Describe tu caso gratis
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default PracticeAreas;
