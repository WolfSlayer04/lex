import React from 'react';
import { Link } from 'react-router-dom';

function ForLawyers() {
    return (
        <div className="flex flex-col items-center w-full grow bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Hero Section */}
            <section className="relative w-full bg-slate-900 border-b border-slate-800 py-24 px-4 sm:px-6 lg:px-8">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHXbMv7q0V005z_2q_ZfDkYV58dZ3pXZN2tC-f_9rK9t0z11z_p7YjK3997wQfJ4M8qN1O1R5rX6z3_5w5YtP0pY8Vb3tS1D6Hk8Z2M5Q4qA2H_S1Z9L0uXZZ9Cq2s0g5y-5y5T1s2v2pP7L6V6F1W6rK3vP3n0zQ_9"
                        alt="Lawyers working in an office"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60 mix-blend-multiply" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary-light text-sm font-bold tracking-widest uppercase mb-8 border border-primary/30 shadow-[0_0_20px_rgba(37,99,235,0.3)] backdrop-blur-md">
                        Plataforma para Profesionales
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
                        Multiplica tu cartera de clientes con <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary-light">LexConecta</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                        Únete a la mayor red de abogados verificados. Recibe solicitudes cualificadas de clientes que necesitan exactamente tu especialidad.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/registro" state={{ userType: 'abogado' }} className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-light text-white font-bold rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all hover:scale-105 text-lg">
                            Crear Perfil Gratis
                        </Link>
                    </div>

                </div>
            </section>

            {/* Benefits grid */}
            <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">¿Por qué más de 5,000 abogados nos eligen?</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">LexConecta no es un simple directorio. Es una herramienta integral para el crecimiento de tu despacho.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-2xl bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-surface-border text-center md:text-left shadow-sm">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-primary mb-6">
                                <span className="material-symbols-outlined text-4xl">travel_explore</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Leads 100% Cualificados</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Filtramos a los clientes por ti. Solo recibirás solicitudes de casos reales que encajen estrictamente con tu jurisdicción y especialidad.
                            </p>
                        </div>

                        <div className="p-8 rounded-2xl bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-surface-border text-center md:text-left shadow-sm">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30 text-green-600 mb-6">
                                <span className="material-symbols-outlined text-4xl">query_stats</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Presencia Digital SEO</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Tu perfil profesional se indexa en los primeros resultados de Google. Multiplica tu visibilidad sin invertir miles de pesos en agencias.
                            </p>
                        </div>

                        <div className="p-8 rounded-2xl bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-surface-border text-center md:text-left shadow-sm">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 mb-6">
                                <span className="material-symbols-outlined text-4xl">verified_user</span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Sello de Verificación</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Al confirmar tu colegiación, obtienes nuestro badge de confianza. Los clientes confían un 85% más en perfiles 100% verificados.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it works for lawyers */}
            <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-surface-dark border-y border-slate-200 dark:border-surface-border">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Consigue clientes en piloto automático</h2>

                            <div className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold font-display text-lg shadow-lg shadow-primary/40">1</div>
                                    <div className="w-0.5 h-full bg-slate-300 dark:bg-slate-700 my-2"></div>
                                </div>
                                <div className="pb-8">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Creas tu Perfil Profesional</h3>
                                    <p className="text-slate-600 dark:text-slate-400">Añades tu foto, áreas de especialidad, colegio de abogados y tarifas. Toma menos de 5 minutos.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold font-display text-lg shadow-lg shadow-primary/40">2</div>
                                    <div className="w-0.5 h-full bg-slate-300 dark:bg-slate-700 my-2"></div>
                                </div>
                                <div className="pb-8">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Recibes Casos Reales</h3>
                                    <p className="text-slate-600 dark:text-slate-400">Nuestros usuarios publican sus problemas legales. Te notificamos al instante si encajan con tu perfil.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="h-10 w-10 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold font-display text-lg shadow-lg shadow-primary/40">3</div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Envías Propuestas y Contratas</h3>
                                    <p className="text-slate-600 dark:text-slate-400">Chatea con el cliente desde la app, envía tu presupuesto y comienza a trabajar. Sin comisiones intermedias.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full lg:w-1/2">
                            {/* UI Mockup Card Representation */}
                            <div className="p-6 rounded-2xl bg-white dark:bg-background-dark border border-slate-200 dark:border-surface-border shadow-2xl relative rotate-2 hover:rotate-0 transition-transform duration-500">
                                <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                                    NUEVO CASO
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                        <span className="material-symbols-outlined">person</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white">María González</h4>
                                        <p className="text-xs text-slate-500">Divorcio Mutuo Acuerdo • Mérida</p>
                                    </div>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 border-l-4 border-primary pl-4 py-1 italic">
                                    "Llevo 5 años casada y queremos tramitar un divorcio express. No hay hijos menores pero sí una vivienda en común al 50%..."
                                </p>
                                <button className="w-full py-3 bg-slate-900 dark:bg-surface-border hover:bg-black dark:hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                                    Contactar a María <span className="material-symbols-outlined text-[20px]">send</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust CTA */}
            <section className="w-full py-20 bg-background-light dark:bg-background-dark text-center">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6">Tu despacho merece crecer hoy</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg max-w-xl mx-auto">Únete a la ola digital legal y deja que los clientes te encuentren a ti. Crea tu perfil gratuito en menos de 5 minutos.</p>
                <Link to="/registro" state={{ userType: 'abogado' }} className="inline-flex px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-all scale-100 hover:scale-105 shadow-xl shadow-primary/20 text-lg">
                    Empezar como Abogado
                </Link>
            </section>
        </div>
    );
}

export default ForLawyers;
