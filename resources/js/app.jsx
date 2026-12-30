import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const pages = import.meta.glob('./pages/*.jsx', { eager: true });

createInertiaApp({
    title: (title) => title ? `${title} · Práctica ICFES` : 'Práctica ICFES',
    resolve: (name) => pages[`./pages/${name}.jsx`].default,
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
