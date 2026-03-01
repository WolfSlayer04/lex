import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <main className="flex flex-col items-center w-full grow">
            <div className="w-full max-w-7xl px-4 md:px-6 lg:px-8 py-6 space-y-12">
                {/* Hero Section */}
                <section
                    className="relative overflow-hidden rounded-2xl bg-surface-dark min-h-[560px] flex items-center justify-center px-4 py-16"
                    data-alt="Abogados trabajando en una oficina moderna con iluminación suave"
                    style={{
                        backgroundImage: "linear-gradient(rgba(17, 23, 34, 0.7) 0%, rgba(17, 23, 34, 0.9) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvkhKlGXUbxlEfKF9yMQnrsncUI8sIgNyzROM3rJGIcK8Nt35CU4Bg9p9uXtdW3Q4FSwIGhgyoGj3DWg0rpjPWYdkzR_OsRez9tnn8MTgDAQaF8RhLnoHlyY67EMQJ9FmwtGdPWTnkWqoGbfiUhUOm8kAtEFZzN8pX4Juj0PQuIrJcUA6rTKOZIdYCFRNW9uOuowlgWaFzOLFLMSPdwu00NVSRjiiPqptcxWtbd3W_0CZlxs3223bfeSTJ2ovQiJIdlwG5Al8hRkwG')",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}>
                    <div className="relative z-10 flex flex-col items-center gap-8 text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-1.5 text-sm font-medium text-secondary border border-secondary/20 backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                            </span>
                            Más de 5,000 abogados verificados
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight text-white">
                            Encuentra al <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-secondary">experto legal</span> para tu caso
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light">
                            Conectamos clientes con los mejores profesionales del derecho de forma rápida, segura y confidencial.
                        </p>
                        {/* Search Box */}
                        <div className="w-full bg-white dark:bg-surface-dark/80 backdrop-blur-md p-2 rounded-xl border border-slate-200 dark:border-border-dark shadow-2xl flex flex-col md:flex-row gap-2 mt-4">
                            <div className="flex-1 flex items-center px-4 h-12 md:h-14 border-b md:border-b-0 md:border-r border-slate-200 dark:border-border-dark">
                                <span className="material-symbols-outlined text-slate-400 mr-3">search</span>
                                <input className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder-slate-500 focus:ring-0 text-sm md:text-base p-0" placeholder="Área de práctica (ej. Divorcio, Laboral)" type="text" />
                            </div>
                            <div className="flex-1 flex items-center px-4 h-12 md:h-14">
                                <span className="material-symbols-outlined text-slate-400 mr-3">location_on</span>
                                <input className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder-slate-500 focus:ring-0 text-sm md:text-base p-0" placeholder="Ciudad o Código Postal" type="text" />
                            </div>
                            <Link to="/buscar" className="h-12 md:h-auto px-8 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold transition-colors flex items-center justify-center gap-2">
                                <span>Buscar</span>
                            </Link>
                        </div>
                        <div className="flex gap-4 text-sm text-slate-400 mt-4">
                            <span>Busquedas populares:</span>
                            <Link className="text-white underline decoration-slate-500 underline-offset-4 hover:text-secondary hover:decoration-secondary transition-all" to="/buscar">Divorcio</Link>
                            <Link className="text-white underline decoration-slate-500 underline-offset-4 hover:text-secondary hover:decoration-secondary transition-all" to="/buscar">Despidos</Link>
                            <Link className="text-white underline decoration-slate-500 underline-offset-4 hover:text-secondary hover:decoration-secondary transition-all" to="/buscar">Herencias</Link>
                        </div>
                    </div>
                </section>

                {/* Features / How it works */}
                <section className="py-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-10">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Cómo funciona LexConecta</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">Tu solución legal en tres simples pasos.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Step 1 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-3xl">edit_note</span>
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">1. Describe tu caso</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                Cuéntanos brevemente qué necesitas resolver. Es gratis, anónimo y sin compromiso alguno.
                            </p>
                        </div>
                        {/* Step 2 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-3xl">mail</span>
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">2. Recibe propuestas</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                Abogados especializados revisarán tu caso y te enviarán presupuestos personalizados en menos de 24h.
                            </p>
                        </div>
                        {/* Step 3 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-3xl">handshake</span>
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">3. Contrata con confianza</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                Compara perfiles, lee reseñas verificadas y elige al abogado que mejor se adapte a tus necesidades.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Featured Practice Areas */}
                <section className="py-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8">
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Áreas de Práctica Destacadas</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">Encuentra especialistas en todas las ramas del derecho.</p>
                        </div>
                        <Link to="/areas-de-practica" className="flex items-center gap-1 text-primary font-bold hover:gap-2 transition-all">
                            Ver todas las áreas <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {/* Card 1 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">family_restroom</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Derecho de Familia</h3>
                        </Link>
                        {/* Card 2 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">work</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Derecho Laboral</h3>
                        </Link>
                        {/* Card 3 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">gavel</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Derecho Penal</h3>
                        </Link>
                        {/* Card 4 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">real_estate_agent</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Inmobiliario</h3>
                        </Link>
                        {/* Card 5 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">description</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Contratos</h3>
                        </Link>
                        {/* Card 6 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">car_crash</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Accidentes</h3>
                        </Link>
                        {/* Card 7 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">flight</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Extranjería</h3>
                        </Link>
                        {/* Card 8 */}
                        <Link className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all" to="/areas-de-practica">
                            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">storefront</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white text-center">Mercantil</h3>
                        </Link>
                    </div>
                </section>

                {/* CTA Section for Professionals */}
                <section className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 md:px-12 md:py-20 text-center md:text-left">
                    {/* Abstract Background Pattern */}
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}>
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="flex-1 max-w-2xl">
                            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-white uppercase bg-white/20 rounded-full backdrop-blur-sm">
                                Para Profesionales
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                ¿Eres abogado? Únete a LexConecta
                            </h2>
                            <p className="text-blue-100 text-lg mb-8 max-w-lg mx-auto md:mx-0">
                                Aumenta tu cartera de clientes, gestiona tus casos eficientemente y construye tu reputación digital.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <Link to="/registro" state={{ userType: 'abogado' }} className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-lg text-center">
                                    Crear Perfil Profesional
                                </Link>
                                <Link to="/para-abogados" className="px-8 py-3 bg-transparent border border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors text-center">
                                    Más información
                                </Link>
                            </div>
                        </div>
                        <div className="hidden md:block w-1/3 relative">
                            {/* Decorative UI Element Mockup */}
                            <div className="bg-surface-dark border border-border-dark p-4 rounded-xl shadow-2xl rotate-3 transform hover:rotate-0 transition-transform duration-500">
                                <div className="flex items-center gap-3 mb-4 border-b border-border-dark pb-3">
                                    <div
                                        className="h-10 w-10 rounded-full bg-gray-600"
                                        data-alt="Avatar de perfil abogado"
                                        style={{
                                            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAuFQEWmJviO9uzSPX26R5SCOjFDf8YwsCTPRzKYifjwXz5GwIshEggCJgnVY3j0H7f6zoxteQCjNKWWtbTDHU0pq2q2h0UNYyezeLdprnrkJUM9SkCx01XFqKh3BeC0iHVrTRAzad2LqvY_igz8o_MrJo8g_2A6lrJ89vEfDK29Y5kpYbfNed9QjgHceD0fNiV4jIX827Q716F1VGNpFhm4Vw_XCxYThMnCEaxh4oS7V9w3NwenNhAIMJzx0SZm92Tx3lzHx6hD70_')",
                                            backgroundSize: "cover"
                                        }}></div>
                                    <div>
                                        <div className="h-2 w-24 bg-slate-500 rounded mb-1"></div>
                                        <div className="h-2 w-16 bg-slate-600 rounded"></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 w-full bg-slate-700 rounded"></div>
                                    <div className="h-2 w-3/4 bg-slate-700 rounded"></div>
                                    <div className="h-2 w-5/6 bg-slate-700 rounded"></div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <div className="h-8 w-full bg-primary rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Home;
