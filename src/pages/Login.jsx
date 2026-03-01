import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
    const { login, isAuthenticated, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Si ya está logueado, redirigir al dashboard correspondiente
    useEffect(() => {
        if (isAuthenticated && user) {
            const dest = location.state?.from?.pathname;
            if (dest && dest !== '/login') {
                navigate(dest, { replace: true });
            } else {
                navigate(user.role === 'abogado' ? '/abogado/dashboard' : '/cliente/dashboard', { replace: true });
            }
        }
    }, [isAuthenticated, user, navigate, location]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Pequeño delay para UX
        await new Promise((r) => setTimeout(r, 600));

        const result = login(email, password);
        setLoading(false);

        if (!result.success) {
            setError(result.error);
        }
        // La redirección ocurre automáticamente por el useEffect de arriba
    };

    return (
        <div className="flex flex-1 flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark w-full grow">
            <div className="w-full max-w-md space-y-8 bg-white dark:bg-surface-dark p-8 md:p-10 rounded-2xl shadow-2xl border border-slate-200 dark:border-surface-border">
                <div className="text-center">
                    <Link to="/" className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
                        <span className="material-symbols-outlined text-4xl">balance</span>
                    </Link>
                    <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        Bienvenido de nuevo
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Ingresa a tu cuenta para continuar en LexConecta
                    </p>
                </div>

                {/* Demo credentials hint */}
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
                    <p className="text-xs font-semibold text-primary mb-2 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">info</span>
                        Cuentas de demostración
                    </p>
                    <div className="space-y-1">
                        <button
                            type="button"
                            onClick={() => { setEmail('cliente@demo.com'); setPassword('demo1234'); }}
                            className="block w-full text-left text-xs text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                        >
                            <span className="font-mono bg-slate-100 dark:bg-background-dark rounded px-1.5 py-0.5">cliente@demo.com</span> / <span className="font-mono bg-slate-100 dark:bg-background-dark rounded px-1.5 py-0.5">demo1234</span> — Cliente
                        </button>
                        <button
                            type="button"
                            onClick={() => { setEmail('abogado@demo.com'); setPassword('demo1234'); }}
                            className="block w-full text-left text-xs text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                        >
                            <span className="font-mono bg-slate-100 dark:bg-background-dark rounded px-1.5 py-0.5">abogado@demo.com</span> / <span className="font-mono bg-slate-100 dark:bg-background-dark rounded px-1.5 py-0.5">demo1234</span> — Abogado
                        </button>
                    </div>
                </div>

                <form className="mt-4 space-y-5" onSubmit={handleSubmit}>
                    {error && (
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-3">
                            <span className="material-symbols-outlined text-red-500 text-[20px]">error</span>
                            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Correo electrónico
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-background-dark py-2.5 pl-10 pr-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                                    placeholder="tu@correo.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Contraseña
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPass ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-background-dark py-2.5 pl-10 pr-10 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass((v) => !v)}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPass ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-background-dark"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 dark:text-slate-300">
                                Recordarme
                            </label>
                        </div>
                        <div className="text-sm">
                            <a href="#" className="font-medium text-primary hover:text-primary-dark transition-colors">
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white transition-all hover:bg-primary-dark shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                    Verificando...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-[18px]">login</span>
                                    Iniciar Sesión
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-white dark:bg-surface-dark px-2 text-slate-500">O continuar con</span>
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-background-dark transition-all">
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="h-5 w-5" alt="Google" />
                            Google
                        </button>
                        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-surface-dark px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-background-dark transition-all">
                            <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="h-5 w-5" alt="Facebook" />
                            Facebook
                        </button>
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                    ¿No tienes una cuenta?{' '}
                    <Link to="/registro" className="font-bold text-primary hover:text-primary-dark transition-colors">
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
