import { Head, Link } from '@inertiajs/react';
import Layout from '../Layout';

export default function Practice({ area }) {
    return (
        <Layout>
            <Head title={area} />
            <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
                <Link href="/" className="font-bold text-primary hover:underline">← Volver a la portada</Link>
                <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{area}</h1>
                <div className="mt-8 rounded-[2rem] border-4 border-stone-200 bg-white p-6 shadow-[0_7px_0_#dedcdc] sm:p-8">
                    <h2 className="text-xl font-extrabold">Aún no hay preguntas</h2>
                    <p className="mt-2 text-stone-600">Aquí aparecerán los ejercicios de esta área cuando estén disponibles.</p>
                </div>
            </main>
        </Layout>
    );
}
