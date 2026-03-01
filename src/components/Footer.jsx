import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-border-dark mt-auto w-full">
            <div className="w-full max-w-7xl mx-auto px-6 py-12 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 text-slate-900 dark:text-white mb-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
                                <span className="material-symbols-outlined text-xl">balance</span>
                            </div>
                            <span className="font-bold text-lg">LexConecta</span>
                        </div>
                        <p className="text-slate-500 text-sm mb-6">
                            La plataforma líder que conecta a personas con necesidades legales con los mejores abogados verificados.
                        </p>
                        <div className="flex gap-4">
                            <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">social_leaderboard</span></a>
                            <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">hub</span></a>
                            <a className="text-slate-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined">photo_camera</span></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-bold mb-4">Plataforma</h3>
                        <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link className="hover:text-primary transition-colors" to="/buscar">Buscar Abogados</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/areas-de-practica">Áreas de Práctica</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/preguntas-frecuentes">Preguntas Frecuentes</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/blog">Blog Legal</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-bold mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link className="hover:text-primary transition-colors" to="/terminos">Términos de Uso</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/privacidad">Política de Privacidad</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/cookies">Cookies</Link></li>
                            <li><Link className="hover:text-primary transition-colors" to="/aviso-legal">Aviso Legal</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-bold mb-4">Contacto</h3>
                        <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-base">mail</span>
                                soporte@lexconecta.com
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-base">call</span>
                                +52 999 123 4567
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-base">location_on</span>
                                Mérida, Yucatán, México
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-200 dark:border-border-dark mt-12 pt-8 text-center text-sm text-slate-500">
                    © 2026 LexConecta. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
