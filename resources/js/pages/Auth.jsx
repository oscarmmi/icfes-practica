import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '../Layout';

const fields = {
    name: {
        label: 'Nombre completo',
        type: 'text',
        autoComplete: 'name',
        placeholder: 'Ej. Laura Sofía Gómez',
    },
    email: {
        label: 'Correo electrónico',
        type: 'email',
        autoComplete: 'email',
        placeholder: 'tu-correo@ejemplo.com',
    },
    password_confirmation: {
        label: 'Confirmar contraseña',
        type: 'password',
        autoComplete: 'new-password',
        placeholder: 'Repite tu contraseña',
    },
};

export default function Auth({ mode }) {
    return <AuthForm key={mode} mode={mode} />;
}

function AuthForm({ mode }) {
    const registering = mode === 'register';
    const title = registering ? 'Crear cuenta' : 'Iniciar sesión';
    const form = useForm(
        registering
            ? { name: '', email: '', password: '', password_confirmation: '' }
            : { email: '', password: '' }
    );

    const passwordField = {
        label: 'Contraseña',
        type: 'password',
        autoComplete: registering ? 'new-password' : 'current-password',
        placeholder: registering ? 'Mínimo 8 caracteres' : 'Ingresa tu contraseña',
    };

    function submit(event) {
        event.preventDefault();
        form.post(registering ? '/register' : '/login', {
            onFinish: () => form.reset('password', ...(registering ? ['password_confirmation'] : [])),
        });
    }

    return (
        <Layout>
            <Head title={`${title} — Práctica ICFES`} />

            <main id="contenido-principal" className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-16">
                <div className="studio-panel overflow-hidden rounded-2xl">
                    <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                        {/* Left context panel */}
                        <aside className="flex flex-col justify-between border-b border-line bg-surface-recessed p-6 sm:p-10 lg:border-r lg:border-b-0">
                            <div>
                                <h1 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.03em] text-ice sm:text-4xl">
                                    {registering
                                        ? 'Prepara tu espacio para el Saber 11'
                                        : 'Retoma tu estudio sin distracciones'}
                                </h1>
                                <p className="mt-4 text-base leading-relaxed text-slate-muted">
                                    {registering
                                        ? 'Crea tu cuenta gratuita para tener listo tu acceso personal mientras se habilitan el historial de sesiones y los simulacros guardados.'
                                        : 'Ingresa con tu correo para acceder a tu cuenta y continuar practicando las cinco pruebas oficiales del Saber 11.'}
                                </p>
                            </div>

                            <div className="mt-8 rounded-xl border border-line bg-surface p-4">
                                <p className="text-sm text-slate-muted">
                                    ¿Solo quieres resolver un ejercicio rápido ahora?
                                </p>
                                <Link
                                    href="/practica/lectura-critica"
                                    className="mt-1.5 inline-flex min-h-10 items-center text-sm font-semibold text-amber hover:text-amber-soft transition-colors"
                                >
                                    Practicar sin iniciar sesión →
                                </Link>
                            </div>
                        </aside>

                        {/* Right form panel */}
                        <section className="p-6 sm:p-10">
                            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ice sm:text-3xl">
                                {title}
                            </h2>

                            <form onSubmit={submit} className="mt-6 grid gap-5" noValidate>
                                {Object.keys(form.data).map((name) => {
                                    const { label, ...attributes } =
                                        name === 'password' ? passwordField : fields[name];
                                    const error = form.errors[name];

                                    return (
                                        <div key={name}>
                                            <label
                                                className="mb-1.5 block text-sm font-semibold text-slate-body"
                                                htmlFor={name}
                                            >
                                                {label}
                                            </label>
                                            <input
                                                {...attributes}
                                                id={name}
                                                name={name}
                                                value={form.data[name]}
                                                onChange={(event) => form.setData(name, event.target.value)}
                                                aria-invalid={Boolean(error)}
                                                aria-describedby={error ? `${name}-error` : undefined}
                                                required
                                                className={`input-studio ${error ? '!border-rose' : ''}`}
                                            />
                                            {error && (
                                                <p
                                                    role="alert"
                                                    id={`${name}-error`}
                                                    className="mt-1.5 text-sm font-medium text-rose"
                                                >
                                                    {error}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}

                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="btn-amber mt-2 w-full min-h-12 cursor-pointer text-base"
                                >
                                    {form.processing
                                        ? registering
                                            ? 'Creando cuenta…'
                                            : 'Iniciando sesión…'
                                        : title}
                                </button>
                            </form>

                            <p className="mt-6 pt-5 border-t border-line text-sm text-slate-muted">
                                {registering ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'}{' '}
                                <Link
                                    href={registering ? '/login' : '/register'}
                                    className="inline-flex min-h-11 items-center font-semibold text-amber hover:text-amber-soft transition-colors"
                                >
                                    {registering ? 'Inicia sesión' : 'Regístrate gratis'}
                                </Link>
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </Layout>
    );
}
