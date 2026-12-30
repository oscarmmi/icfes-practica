import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '../Layout';

const fields = {
    name: { label: 'Nombre', type: 'text', autoComplete: 'name' },
    email: { label: 'Correo electrónico', type: 'email', autoComplete: 'email' },
    password_confirmation: { label: 'Confirmar contraseña', type: 'password', autoComplete: 'new-password' },
};

export default function Auth({ mode }) {
    return <AuthForm key={mode} mode={mode} />;
}

function AuthForm({ mode }) {
    const registering = mode === 'register';
    const title = registering ? 'Crear cuenta' : 'Iniciar sesión';
    const form = useForm(registering
        ? { name: '', email: '', password: '', password_confirmation: '' }
        : { email: '', password: '' });
    const passwordField = {
        label: 'Contraseña',
        type: 'password',
        autoComplete: registering ? 'new-password' : 'current-password',
    };

    function submit(event) {
        event.preventDefault();
        form.post(registering ? '/register' : '/login', {
            onFinish: () => form.reset('password', ...(registering ? ['password_confirmation'] : [])),
        });
    }

    return (
        <Layout>
            <Head title={title} />
            <main className="mx-auto max-w-lg px-5 py-12 sm:py-20">
                <div className="rounded-[2rem] border-4 border-stone-200 bg-white p-6 shadow-[0_7px_0_#dedcdc] sm:p-8">
                    <h1 className="mb-6 text-3xl font-extrabold tracking-tight">{title}</h1>
                    <form onSubmit={submit} className="grid gap-4">
                        {Object.keys(form.data).map((name) => {
                            const { label, ...attributes } = name === 'password' ? passwordField : fields[name];
                            const error = form.errors[name];

                            return (
                                <div key={name}>
                                    <label className="mb-1.5 block text-sm font-bold" htmlFor={name}>{label}</label>
                                    <input
                                        {...attributes}
                                        id={name}
                                        name={name}
                                        value={form.data[name]}
                                        onChange={(event) => form.setData(name, event.target.value)}
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={error ? `${name}-error` : undefined}
                                        required
                                        className="w-full rounded-xl border border-stone-300 px-4 py-3 focus:border-primary focus:outline-2 focus:outline-primary"
                                    />
                                    {error && <p role="alert" id={`${name}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
                                </div>
                            );
                        })}
                        <button type="submit" disabled={form.processing} className="mt-2 rounded-full bg-primary px-6 py-3.5 font-bold text-white shadow-[0_4px_0_#1a4700] hover:bg-[#235b00] disabled:opacity-60">
                            {title}
                        </button>
                    </form>
                    <p className="mt-6 text-sm text-stone-600">
                        {registering ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?'}{' '}
                        <Link href={registering ? '/login' : '/register'} className="font-bold text-primary hover:underline">
                            {registering ? 'Inicia sesión' : 'Regístrate'}
                        </Link>
                    </p>
                </div>
            </main>
        </Layout>
    );
}
