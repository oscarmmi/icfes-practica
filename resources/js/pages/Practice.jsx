import { useEffect, useState } from 'react';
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

function formatClock(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function Practice({ area, slug, areas }) {
    const { auth } = usePage().props;
    const resolvedSlug = slug ?? Object.keys(areas || {}).find((k) => areas[k] === area) ?? 'lectura-critica';
    const meta = AREA_META[resolvedSlug] ?? AREA_META['lectura-critica'];
    const questions = SAMPLE_QUESTIONS[resolvedSlug] ?? SAMPLE_QUESTIONS['lectura-critica'];
    const areaColor = AREA_COLORS[resolvedSlug] ?? '#F59E0B';

    const [mode, setMode] = useState('guided');
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timerRunning, setTimerRunning] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(15 * 60);

    useEffect(() => {
        setQuestionIndex(0);
        setAnswers({});
        setTimerRunning(false);
        setSecondsLeft(15 * 60);
    }, [resolvedSlug]);

    useEffect(() => {
        if (!timerRunning || secondsLeft <= 0) return undefined;
        const id = window.setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => window.clearInterval(id);
    }, [timerRunning, secondsLeft]);

    const currentQuestion = questions[questionIndex];
    const selectedOption = answers[currentQuestion.id] ?? null;
    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === currentQuestion.correct;
    const answeredCount = Object.keys(answers).length;
    const correctCount = questions.filter((q) => answers[q.id] === q.correct).length;

    function selectOption(idx) {
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
    }

    return (
        <Layout>
            <Head title={`${area} — Práctica ICFES`} />

            <main id="contenido-principal" className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
                {/* Top navigation strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-line">
                    <Link
                        href="/"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-muted hover:text-ice transition-colors"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M19 12H5m6 6-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>Volver a la portada</span>
                    </Link>

                    <div className="flex items-center gap-2.5 text-xs text-slate-muted">
                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: areaColor }}
                        />
                        <span className="font-mono tabular-nums">{meta.suggestedTime}</span>
                    </div>
                </div>

                {/* Title + Mode selector */}
                <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-ice sm:text-5xl">
                            {area}
                        </h1>
                        <p className="mt-2.5 max-w-[62ch] text-base leading-relaxed text-slate-muted">
                            {meta.focus}
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Modo de estudio"
                        className="inline-flex self-start rounded-xl border border-line bg-surface p-1"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'guided'}
                            onClick={() => setMode('guided')}
                            className={`min-h-10 cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                                mode === 'guided'
                                    ? 'bg-[#F59E0B] text-[#0B0F17]'
                                    : 'text-slate-muted hover:text-ice'
                            }`}
                        >
                            Práctica guiada
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'timed'}
                            onClick={() => setMode('timed')}
                            className={`min-h-10 cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
                                mode === 'timed'
                                    ? 'bg-[#F59E0B] text-[#0B0F17]'
                                    : 'text-slate-muted hover:text-ice'
                            }`}
                        >
                            Ritmo simulacro
                        </button>
                    </div>
                </div>

                {/* Area switcher pills */}
                <nav aria-label="Cambiar área de práctica" className="mt-6 flex flex-wrap gap-2">
                    {Object.entries(areas || {}).map(([itemSlug, itemName]) => {
                        const current = itemSlug === resolvedSlug;
                        const dotColor = AREA_COLORS[itemSlug] ?? '#F59E0B';
                        return (
                            <Link
                                key={itemSlug}
                                href={`/practica/${itemSlug}`}
                                aria-current={current ? 'page' : undefined}
                                className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                                    current
                                        ? 'border-amber bg-surface-active text-ice'
                                        : 'border-line bg-surface text-slate-muted hover:border-line-strong hover:text-ice'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className="h-2 w-2 rounded-full"
                                    style={{ backgroundColor: dotColor }}
                                />
                                <span>{itemName}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Main workspace */}
                <div className="mt-8 grid gap-7 lg:grid-cols-[1.5fr_0.75fr] lg:items-start">
                    {/* Question card */}
                    <section aria-label="Ejercicio ilustrativo" className="studio-panel rounded-2xl p-5 sm:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                            <span className="text-xs font-semibold text-slate-muted">
                                Muestra <span className="font-mono text-ice tabular-nums">{questionIndex + 1}</span> de{' '}
                                <span className="font-mono text-ice tabular-nums">{questions.length}</span>
                            </span>
                            <span className="rounded-md bg-amber/15 px-2.5 py-1 text-xs font-semibold text-amber-soft">
                                Ejercicio ilustrativo
                            </span>
                        </div>

                        <div className="mt-5 rounded-xl border border-line bg-surface-recessed p-4 sm:p-5">
                            <p className="max-w-[68ch] text-base leading-relaxed text-slate-body">
                                {currentQuestion.context}
                            </p>
                        </div>

                        <h2 className="mt-6 font-display text-xl font-bold leading-snug text-ice sm:text-2xl">
                            {currentQuestion.prompt}
                        </h2>

                        <div className="mt-5 grid gap-3">
                            {currentQuestion.options.map((option, idx) => {
                                const chosen = selectedOption === idx;
                                const right = idx === currentQuestion.correct;
                                let optionClass =
                                    'border-line bg-surface-recessed text-slate-body hover:border-line-strong hover:text-ice';
                                let keyClass = 'bg-line text-slate-body';

                                if (isAnswered) {
                                    if (right) {
                                        optionClass = 'border-emerald bg-emerald/10 text-ice font-semibold';
                                        keyClass = 'bg-emerald text-obsidian';
                                    } else if (chosen) {
                                        optionClass = 'border-rose bg-rose/10 text-ice';
                                        keyClass = 'bg-rose text-obsidian';
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => selectOption(idx)}
                                        aria-pressed={chosen}
                                        className={`flex min-h-12 w-full cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-base transition-colors ${optionClass}`}
                                    >
                                        <span
                                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${keyClass}`}
                                        >
                                            {LETTERS[idx]}
                                        </span>
                                        <span className="flex-1 leading-snug">{option}</span>
                                        {isAnswered && right && (
                                            <span className="text-xs font-semibold text-emerald">Correcta</span>
                                        )}
                                        {isAnswered && chosen && !right && (
                                            <span className="text-xs font-semibold text-rose">Tu respuesta</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {isAnswered && (
                            <div
                                role="status"
                                className="mt-6 rounded-xl border border-line-strong bg-surface-active p-4 sm:p-5"
                            >
                                <p className="font-display text-lg font-bold text-ice">
                                    {isCorrect
                                        ? '¡Correcto! Buen razonamiento.'
                                        : `La respuesta correcta es la ${LETTERS[currentQuestion.correct]}.`}
                                </p>
                                <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-slate-muted sm:text-base">
                                    {currentQuestion.explanation}
                                </p>
                            </div>
                        )}

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-line">
                            <button
                                type="button"
                                disabled={questionIndex === 0}
                                onClick={() => setQuestionIndex((i) => Math.max(0, i - 1))}
                                className="btn-studio !py-2.5 !px-4 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Anterior
                            </button>

                            <button
                                type="button"
                                disabled={questionIndex >= questions.length - 1}
                                onClick={() => setQuestionIndex((i) => Math.min(questions.length - 1, i + 1))}
                                className="btn-amber !py-2.5 !px-5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                Siguiente muestra
                            </button>
                        </div>
                    </section>

                    {/* Side rail */}
                    <aside className="flex flex-col gap-5">
                        {mode === 'timed' && (
                            <div className="studio-panel rounded-2xl p-5">
                                <h2 className="font-display text-lg font-bold text-ice">
                                    Cronómetro de práctica
                                </h2>
                                <p className="mt-3 font-mono text-4xl font-semibold tracking-tight text-amber tabular-nums">
                                    {formatClock(secondsLeft)}
                                </p>
                                <p className="mt-1.5 text-xs text-slate-muted">
                                    Bloque de entrenamiento de 15 min ({meta.suggestedTime}).
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setTimerRunning((r) => !r)}
                                        className="btn-amber !py-2 !px-4 text-xs"
                                    >
                                        {timerRunning ? 'Pausar' : 'Iniciar reloj'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTimerRunning(false);
                                            setSecondsLeft(15 * 60);
                                        }}
                                        className="btn-studio !py-2 !px-3.5 text-xs"
                                    >
                                        Reiniciar
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="studio-panel rounded-2xl p-5">
                            <h2 className="font-display text-lg font-bold text-ice">
                                Avance de esta muestra
                            </h2>
                            <dl className="mt-3.5 space-y-2.5 text-sm">
                                <div className="flex items-center justify-between border-b border-line pb-2.5">
                                    <dt className="text-slate-muted">Respondidas</dt>
                                    <dd className="font-mono font-semibold text-ice tabular-nums">
                                        {answeredCount} / {questions.length}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between border-b border-line pb-2.5">
                                    <dt className="text-slate-muted">Aciertos</dt>
                                    <dd className="font-mono font-semibold text-emerald tabular-nums">
                                        {correctCount} / {questions.length}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-slate-muted">Formato oficial</dt>
                                    <dd className="text-right text-xs font-medium text-slate-body max-w-44">
                                        {meta.examFormat}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="rounded-2xl border border-line bg-surface-recessed p-5">
                            <h2 className="font-display text-base font-bold text-ice">
                                Banco completo en preparación
                            </h2>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                                Estos ejercicios son una muestra ilustrativa del formato Saber 11 mientras se carga el banco completo en base de datos.
                            </p>
                            {!auth.user && (
                                <Link
                                    href="/register"
                                    className="mt-3.5 inline-flex min-h-10 items-center text-sm font-semibold text-amber hover:text-amber-soft transition-colors"
                                >
                                    Crear cuenta gratuita →
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>
            </main>
        </Layout>
    );
}
