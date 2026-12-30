import { Link, usePage } from '@inertiajs/react';

export default function Layout({ children }) {
    const { auth } = usePage().props;

    return (
        <>
            <header className="sticky top-0 z-10 border-b border-black/10 bg-[#f8f6f5]/90 backdrop-blur">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
                    <Link href="/" className="text-lg font-extrabold tracking-tight text-primary">Práctica ICFES</Link>
                    <nav className="flex flex-wrap items-center gap-2 text-sm font-bold" aria-label="Navegación principal">
                        <a href="/#areas" className="rounded-full px-3 py-2 text-primary hover:bg-primary/10">Áreas de práctica</a>
                        {auth.user ? (
                            <>
                                <span className="max-w-40 truncate px-2">{auth.user.name}</span>
                                <Link href="/logout" method="post" as="button" className="rounded-full px-3 py-2 text-primary hover:bg-primary/10">Cerrar sesión</Link>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="rounded-full px-3 py-2 text-primary hover:bg-primary/10">Iniciar sesión</Link>
                                <Link href="/register" className="rounded-full bg-primary px-4 py-2 text-white hover:bg-[#235b00]">Registrarse</Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>
            {children}
        </>
    );
}
