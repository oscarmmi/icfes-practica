import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export function BrandMark({ className = 'h-7 w-7' }) {
    return (
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
            <rect
                x="2"
                y="2"
                width="24"
                height="24"
                rx="6"
                style={{ fill: 'var(--color-surface)', stroke: 'var(--color-line-strong)' }}
                strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="5" fill="#F59E0B" />
            <path
                d="M14 5.5V7.5M14 20.5V22.5M5.5 14H7.5M20.5 14H22.5"
                stroke="#F59E0B"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.75"
            />
        </svg>
    );
}

function getInitialTheme() {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export default function Layout({ children }) {
    const { auth } = usePage().props;
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('icfes-theme', theme);
        } catch {
            // Ignore storage restrictions
        }
    }, [theme]);

    const isDark = theme === 'dark';

    function toggleTheme() {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }

    return (
        <div className="min-h-screen bg-obsidian text-ice flex flex-col">
            <a
                href="#contenido-principal"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#F59E0B] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B0F17]"
            >
                Ir al contenido principal
            </a>

            <header className="sticky top-0 z-40 border-b border-line bg-obsidian/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3.5 py-2.5 sm:px-8 sm:py-3.5">
                    <Link
                        href="/"
                        className="inline-flex min-h-11 shrink-0 items-center gap-2 text-ice transition-opacity hover:opacity-90"
                    >
                        <BrandMark className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                        <span className="font-display text-lg font-extrabold tracking-[-0.03em] whitespace-nowrap sm:text-xl">
                            Práctica ICFES
                        </span>
                    </Link>

                    <nav
                        className="flex shrink-0 items-center gap-1 sm:gap-2 text-xs font-semibold sm:text-sm"
                        aria-label="Navegación principal"
                    >
                        <Link
                            href="/#areas"
                            className="hidden sm:inline-flex min-h-11 items-center rounded-lg px-3 text-slate-muted transition-colors hover:bg-surface hover:text-ice"
                        >
                            Áreas Saber 11
                        </Link>

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                            aria-pressed={!isDark}
                            title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-slate-body transition-colors hover:border-line-strong hover:text-ice"
                        >
                            {isDark ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </button>

                        {auth.user ? (
                            <>
                                <span className="max-w-24 truncate rounded-lg border border-line bg-surface px-2.5 py-1.5 text-ice sm:max-w-44 sm:px-3 sm:py-2">
                                    {auth.user.name}
                                </span>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="inline-flex min-h-11 cursor-pointer items-center rounded-lg px-2 text-rose transition-colors hover:bg-rose/10 sm:px-3"
                                >
                                    Salir
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-slate-body transition-colors hover:bg-surface hover:text-ice sm:px-3"
                                >
                                    Ingresar
                                </Link>
                                <Link
                                    href="/register"
                                    className="btn-amber !py-2 !px-2.5 text-xs whitespace-nowrap sm:!px-4 sm:text-sm"
                                >
                                    Crear cuenta
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <div className="flex-1">{children}</div>

            <footer className="border-t border-line bg-surface-recessed">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                        <div className="flex items-center gap-2">
                            <BrandMark className="h-5 w-5 shrink-0" />
                            <span className="font-display text-base font-bold text-ice whitespace-nowrap">Práctica ICFES</span>
                        </div>
                        <span aria-hidden="true" className="hidden text-line-strong sm:inline">·</span>
                        <span>Preparación Saber 11 · Colombia</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                        <Link href="/practica/lectura-critica" className="hover:text-ice transition-colors">
                            Lectura crítica
                        </Link>
                        <Link href="/practica/matematicas" className="hover:text-ice transition-colors">
                            Matemáticas
                        </Link>
                        <Link href="/practica/sociales-y-ciudadanas" className="hover:text-ice transition-colors">
                            Sociales
                        </Link>
                        <Link href="/practica/ciencias-naturales" className="hover:text-ice transition-colors">
                            Ciencias
                        </Link>
                        <Link href="/practica/ingles" className="hover:text-ice transition-colors">
                            Inglés
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
