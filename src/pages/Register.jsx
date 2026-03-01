import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Register() {
    const location = useLocation();
    const navigate = useNavigate();
    const { register, isAuthenticated, user } = useAuth();

    const [userType, setUserType] = useState(location.state?.userType || 'cliente');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPass, setShowPass] = useState(false);

    const [form, setForm] = useState({
        name: '',
        lastname: '',
        email: '',
        password: '',
        confirmPassword: '',
        license: '',
        college: '',
        terms: false,
    });

    // Redirigir si ya está autenticado
    useEffect(() => {
        if (isAuthenticated && user) {
            navigate(user.role === 'abogado' ? '/abogado/dashboard' : '/cliente/dashboard', { replace: true });
        }
    }, [isAuthenticated, user, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validaciones
        if (form.password !== form.confirmPassword) {
            setError('Las contraseñas no coinciden.');
            return;
        }
        if (form.password.length < 8) {
            setError('La contraseña debe tener al menos 8 caracteres.');
            return;
        }
        if (!form.terms) {
            setError('Debes aceptar los Términos y Condiciones.');
            return;
        }

        setLoading(true);
        await new Promise((r) => setTimeout(r, 700));

        const result = register({
            email: form.email,
            password: form.password,
            name: form.name,
            lastname: form.lastname,
            role: userType,
            license: form.license,
            college: form.college,
        });

        setLoading(false);

        if (!result.success) {
            setError(result.error);
        }
        // Redirección automática por el useEffect
    };

    const inputClass = 'block w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-background-dark py-2.5 pl-10 pr-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors';

    return (
        <div className="flex flex-1 flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark w-full grow">
            <div className="w-full max-w-2xl space-y-8 bg-white dark:bg-surface-dark p-8 md:p-10 rounded-2xl shadow-2xl border border-slate-200 dark:border-surface-border">
                <div className="text-center">
                    <Link to="/" className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
                        <span className="material-symbols-outlined text-4xl">balance</span>
                    </Link>
                    <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        Únete a LexConecta
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Crea tu cuenta gratis y empieza a conectarte con los mejores profesionales
                    </p>
                </div>

                {/* Tipo de Usuario */}
                <div className="flex justify-center p-1 bg-slate-100 dark:bg-background-dark rounded-xl w-full max-w-sm mx-auto mt-8">
                    <button
                        type="button"
                        onClick={() => setUserType('cliente')}
                        className={`w-1/2 py-2.5 px-4 text-sm font-bold rounded-lg transition-all ${userType === 'cliente'
                            ? 'bg-white dark:bg-surface-dark text-primary shadow-sm'
                            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[16px] align-middle mr-1">search</span>
                        Busco Abogado
                    </button>
                    <button
                        type="button"
                        onClick={() => setUserType('abogado')}
                        className={`w-1/2 py-2.5 px-4 text-sm font-bold rounded-lg transition-all ${userType === 'abogado'
                            ? 'bg-white dark:bg-surface-dark text-primary shadow-sm'
                            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                            }`}
                    >
                        <span className="material-symbols-outlined text-[16px] align-middle mr-1">gavel</span>
                        Soy Abogado
                    </button>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-3">
                            <span className="material-symbols-outlined text-red-500 text-[20px]">error</span>
                            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Nombre */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nombre</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">person</span>
                                </div>
                                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Carlos" />
                            </div>
                        </div>

                        {/* Apellidos */}
                        <div>
                            <label htmlFor="lastname" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Apellidos</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">badge</span>
                                </div>
                                <input id="lastname" name="lastname" type="text" required value={form.lastname} onChange={handleChange} className={inputClass} placeholder="Méndez" />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="md:col-span-2">
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Correo electrónico</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="tu@correo.com" />
                            </div>
                        </div>

                        {/* Info Profesional (solo abogado) */}
                        {userType === 'abogado' && (
                            <div className="md:col-span-2 space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-[18px]">gavel</span>
                                    Información Profesional
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="license" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nº Colegiado</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                                <span className="material-symbols-outlined text-[20px]">assignment_ind</span>
                                            </div>
                                            <input id="license" name="license" type="text" value={form.license} onChange={handleChange} className={inputClass} placeholder="Ej. 12456" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="college" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Colegio de Abogados</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                                <span className="material-symbols-outlined text-[20px]">account_balance</span>
                                            </div>
                                            <input id="college" name="college" type="text" value={form.college} onChange={handleChange} className={inputClass} placeholder="Ej. BMA" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contraseña</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input
                                    id="password" name="password"
                                    type={showPass ? 'text' : 'password'}
                                    required value={form.password} onChange={handleChange}
                                    className="block w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-background-dark py-2.5 pl-10 pr-10 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                                    placeholder="Mín. 8 caracteres"
                                />
                                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    <span className="material-symbols-outlined text-[20px]">{showPass ? 'visibility_off' : 'visibility'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Confirmar Contraseña</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input
                                    id="confirmPassword" name="confirmPassword"
                                    type={showPass ? 'text' : 'password'}
                                    required value={form.confirmPassword} onChange={handleChange}
                                    className={inputClass}
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Terms */}
                    <div className="flex items-start">
                        <div className="h-5 flex items-center">
                            <input
                                id="terms" name="terms" type="checkbox"
                                checked={form.terms} onChange={handleChange}
                                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-background-dark"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="terms" className="font-medium text-slate-600 dark:text-slate-400">
                                Acepto los{' '}
                                <a href="#" className="text-primary hover:text-primary-dark hover:underline">Términos y Condiciones</a>
                                {' '}y la{' '}
                                <a href="#" className="text-primary hover:text-primary-dark hover:underline">Política de Privacidad</a>
                                {' '}de LexConecta.
                            </label>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center items-center gap-2 rounded-lg bg-primary px-4 py-3.5 sm:py-3 text-base sm:text-sm font-bold text-white transition-all hover:bg-primary-dark shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                    Creando cuenta...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-[18px]">person_add</span>
                                    Crear Cuenta {userType === 'abogado' ? 'Profesional' : ''}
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
                            <span className="bg-white dark:bg-surface-dark px-2 text-slate-500">O regístrate con</span>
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
                    ¿Ya tienes cuenta?{' '}
                    <Link to="/login" className="font-bold text-primary hover:text-primary-dark transition-colors">
                        Inicia sesión aquí
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
