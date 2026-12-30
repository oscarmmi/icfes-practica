import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import Layout from '../Layout';
import { AREA_META, SAMPLE_QUESTIONS } from '../data/sampleQuestions';

const LETTERS = ['A', 'B', 'C', 'D'];

const AREA_COLORS = {
    'lectura-critica': '#F59E0B',
    matematicas: '#38BDF8',
    'sociales-y-ciudadanas': '#FB7185',
    'ciencias-naturales': '#34D399',
    ingles: '#A78BFA',
};

export default function Home({ areas }) {
    const { auth } = usePage().props;
    const areaEntries = Object.entries(areas);
    const defaultSlug = areaEntries[0]?.[0] ?? 'lectura-critica';

    const [activeSlug, setActiveSlug] = useState(defaultSlug);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);

    const activeName = areas[activeSlug] ?? 'Lectura crítica';
    const sample = SAMPLE_QUESTIONS[activeSlug]?.[0] ?? SAMPLE_QUESTIONS['lectura-critica'][0];

    function handleAreaPreview(slug) {
        if (slug !== activeSlug) {
            setActiveSlug(slug);
            setSelectedOption(null);
            setShowExplanation(false);
        }
    }

    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === sample.correct;

    return (
        <Layout>
            <Head title="Saber 11 — Práctica ICFES" />

            <main id="contenido-principal" className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:py-14">
                <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-12">
                    {/* Left Column: Hero thesis + 5 official areas */}
                    <section id="hero-studio">
                        <h1 className="font-display text-[clamp(2.4rem,5vw,4.15rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ice text-balance">
                            Enfócate en el <span className="text-amber">Saber 11</span> sin distracciones.
                        </h1>

                        <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-muted sm:text-lg">
                            Estudia de noche o desde el celular con una interfaz serena, explicaciones inmediatas y las cinco pruebas oficiales sin registro obligatorio.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3.5">
                            <Link
                                href={`/practica/${activeSlug}`}
                                className="btn-amber min-h-12 text-base"
                            >
                                <span>Practicar {activeName}</span>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                                    <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>

                            {!auth.user && (
                                <Link
                                    href="/register"
                                    className="btn-studio min-h-12 text-base"
                                >
                                    Crear cuenta gratis
                                </Link>
                            )}
                        </div>

                        {/* Five official Saber 11 areas */}
                        <div id="areas" className="mt-9 scroll-mt-24">
                            <h2 className="sr-only">Áreas oficiales del examen</h2>
                            <ul className="grid gap-2.5">
                                {areaEntries.map(([slug, areaName], index) => {
                                    const meta = AREA_META[slug];
                                    const isCurrent = activeSlug === slug;
                                    const dotColor = AREA_COLORS[slug] ?? '#F59E0B';
                                    const num = String(index + 1).padStart(2, '0');

                                    return (
                                        <li key={slug}>
                                            <Link
                                                href={`/practica/${slug}`}
                                                onMouseEnter={() => handleAreaPreview(slug)}
                                                onFocus={() => handleAreaPreview(slug)}
                                                className={`area-row group flex min-h-14 items-center justify-between gap-4 rounded-xl border px-4 py-3 ${
                                                    isCurrent
                                                        ? 'border-amber bg-surface-active text-ice'
                                                        : 'border-line bg-surface text-slate-body hover:border-line-strong hover:bg-surface-active/70 hover:text-ice'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3.5 min-w-0">
                                                    <span
                                                        aria-hidden="true"
                                                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                                                        style={{ backgroundColor: dotColor }}
                                                    />
                                                    <span className="font-mono text-xs font-semibold text-slate-muted tabular-nums">
                                                        {num}
                                                    </span>
                                                    <span className="text-base font-semibold truncate sm:text-lg">
                                                        {areaName}
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-3 shrink-0">
                                                    <span className="hidden font-mono text-xs text-slate-muted tabular-nums sm:inline">
                                                        {meta?.suggestedTime}
                                                    </span>
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        aria-hidden="true"
                                                        className={`transition-transform duration-200 ${
                                                            isCurrent
                                                                ? 'text-amber translate-x-0.5'
                                                                : 'text-slate-muted group-hover:text-ice group-hover:translate-x-0.5'
                                                        }`}
                                                    >
                                                        <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </section>

                    {/* Right Column: Live Interactive Illustrative Question Deck */}
                    <section
                        aria-label="Muestra interactiva de práctica"
                        className="studio-panel rounded-2xl p-5 sm:p-8 lg:sticky lg:top-24"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                            <div className="flex items-center gap-2.5">
                                <span
                                    aria-hidden="true"
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: AREA_COLORS[activeSlug] ?? '#F59E0B' }}
                                />
                                <h2 className="font-display text-lg font-bold text-ice">
                                    {activeName} · Muestra rápida
                                </h2>
                            </div>
                            <span className="rounded-md bg-amber/15 px-2.5 py-1 text-xs font-semibold text-amber-soft">
                                Ejemplo ilustrativo
                            </span>
                        </div>

                        <div key={activeSlug} className="studio-reveal">
                            <div className="mt-5 rounded-xl border border-line bg-surface-recessed p-4">
                                <p className="text-sm leading-relaxed text-slate-body">
                                    {sample.context}
                                </p>
                            </div>

                            <p className="mt-5 text-base font-semibold leading-snug text-ice sm:text-lg">
                                {sample.prompt}
                            </p>
                        </div>

                        <div className="mt-4 grid gap-2.5">
                            {sample.options.map((opt, idx) => {
                                const chosen = selectedOption === idx;
                                const right = idx === sample.correct;
                                let optionClasses =
                                    'border-line bg-surface-recessed text-slate-body hover:border-line-strong hover:text-ice';
                                let keyClasses = 'bg-line text-slate-body';

                                if (isAnswered) {
                                    if (right) {
                                        optionClasses = 'border-emerald bg-emerald/10 text-ice font-semibold';
                                        keyClasses = 'bg-emerald text-obsidian';
                                    } else if (chosen) {
                                        optionClasses = 'border-rose bg-rose/10 text-ice';
                                        keyClasses = 'bg-rose text-obsidian';
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => {
                                            setSelectedOption(idx);
                                            setShowExplanation(true);
                                        }}
                                        className={`flex min-h-12 w-full cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-sm transition-colors sm:text-base ${optionClasses}`}
                                    >
                                        <span
                                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${keyClasses}`}
                                        >
                                            {LETTERS[idx]}
                                        </span>
                                        <span className="flex-1 leading-snug">{opt}</span>
                                        {isAnswered && right && (
                                            <span className="text-xs font-semibold text-emerald">Correcta</span>
                                        )}
                                        {isAnswered && chosen && !right && (
                                            <span className="text-xs font-semibold text-rose">Revisar</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {showExplanation && (
                            <div
                                role="status"
                                className="mt-4 rounded-xl border border-line-strong bg-surface-active p-4 text-sm leading-relaxed"
                            >
                                <p className="font-semibold text-ice">
                                    {isCorrect
                                        ? 'Respuesta correcta.'
                                        : `La opción correcta es la ${LETTERS[sample.correct]}.`}
                                </p>
                                <p className="mt-1 text-slate-muted">{sample.explanation}</p>
                            </div>
                        )}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line text-sm">
                            <button
                                type="button"
                                onClick={() => setShowExplanation((prev) => !prev)}
                                className="cursor-pointer font-medium text-slate-muted underline underline-offset-4 hover:text-ice"
                            >
                                {showExplanation ? 'Ocultar explicación' : 'Ver explicación'}
                            </button>
                            <Link
                                href={`/practica/${activeSlug}`}
                                className="font-semibold text-amber hover:text-amber-soft transition-colors"
                            >
                                Ir a {activeName} →
                            </Link>
                        </div>
                    </section>
                </div>

                {/* Below the fold: Restrained study-flow overview */}
                <section
                    aria-labelledby="ritmo-heading"
                    className="mt-14 border-t border-line pt-10"
                >
                    <div className="grid gap-8 lg:grid-cols-[0.85fr_2.15fr] lg:items-start">
                        <div>
                            <h2 id="ritmo-heading" className="font-display text-2xl font-bold tracking-[-0.02em] text-ice sm:text-3xl">
                                Diseñada para estudiar con calma en móvil o PC
                            </h2>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-muted sm:text-base">
                                Escala oficial Saber 11 de <span className="font-mono text-slate-body tabular-nums">0 a 500</span> puntos distribuida en cinco pruebas.
                            </p>
                        </div>

                        <dl className="grid gap-6 sm:grid-cols-3 lg:border-l lg:border-line lg:pl-10">
                            <div>
                                <dt className="font-display text-lg font-bold text-ice">Entrada sin fricción</dt>
                                <dd className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                                    Abre cualquier área y resuelve ejercicios de muestra al instante sin llenar formularios previos.
                                </dd>
                            </div>
                            <div className="sm:border-l sm:border-line sm:pl-6">
                                <dt className="font-display text-lg font-bold text-ice">Ritmo de simulacro</dt>
                                <dd className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                                    Activa el cronómetro de práctica para entrenar el manejo del tiempo frente a textos largos y gráficas.
                                </dd>
                            </div>
                            <div className="sm:border-l sm:border-line sm:pl-6">
                                <dt className="font-display text-lg font-bold text-ice">Cuenta preparada</dt>
                                <dd className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                                    Crea tu cuenta gratuita para tener listo tu acceso mientras se activa el banco completo en base de datos.
                                </dd>
                            </div>
                        </dl>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
