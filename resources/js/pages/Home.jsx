import { Link } from '@inertiajs/react';
import Layout from '../Layout';

export default function Home({ areas }) {
    return (
        <Layout>
            <main className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
                <section className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
                    <div>
                        <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                            Prepárate para las <em className="text-primary">pruebas Saber 11</em>
                        </h1>
                        <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">Elige un área del examen y explora su espacio de práctica.</p>
                        <a href="#areas" className="mt-7 inline-flex rounded-full bg-primary px-7 py-4 font-bold text-white shadow-[0_4px_0_#1a4700] hover:bg-[#235b00]">Explorar áreas</a>
                    </div>
                    <aside className="rounded-[2rem] border-4 border-stone-200 bg-white p-6 shadow-[0_7px_0_#dedcdc] sm:p-8" aria-labelledby="exam-title">
                        <div className="flex items-center gap-4">
                            <span className="rounded-full bg-[#d9eeff] px-4 py-1.5 text-xs font-extrabold text-[#004c6e]">SABER 11</span>
                            <div aria-hidden="true" className="h-2.5 flex-1 rounded-full bg-[#fec700]"></div>
                        </div>
                        <h2 id="exam-title" className="mt-5 text-2xl font-extrabold">Práctica por área</h2>
                        <ul className="mt-4 grid gap-2">
                            {Object.values(areas).map((area) => (
                                <li key={area} className="rounded-xl bg-[#f2f0f0] px-4 py-2.5 text-sm font-semibold">{area}</li>
                            ))}
                        </ul>
                    </aside>
                </section>
                <section id="areas" className="scroll-mt-24" aria-labelledby="areas-title">
                    <h2 id="areas-title" className="mb-6 text-3xl font-extrabold tracking-tight">Áreas de práctica</h2>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(areas).map(([slug, area]) => (
                            <li key={slug}>
                                <Link href={`/practica/${slug}`} className="flex min-h-20 items-center justify-between gap-3 rounded-2xl border-2 border-stone-200 bg-white px-5 py-4 font-bold transition-colors hover:border-primary hover:text-primary">
                                    {area}
                                    <span aria-hidden="true" className="text-primary">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </Layout>
    );
}
