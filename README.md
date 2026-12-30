# Práctica ICFES

Base para una plataforma de práctica Saber 11 en Laravel 13, React, Inertia, Tailwind y MySQL.

## Desarrollo local

1. Usa PHP 8.3 o superior con `pdo_mysql`, Composer y Node.js 22.12 o superior.
2. Ejecuta `composer install` y `npm ci`.
3. Copia `.env.example` a `.env` y ejecuta `php artisan key:generate`.
4. Ejecuta `npm run build` y `php artisan serve`.
5. Abre `http://127.0.0.1:8000`.

La portada y las pantallas de práctica funcionan con sesiones en archivos. El registro y el inicio de sesión requieren MySQL. Crea una base exclusiva para este proyecto, configura las variables `DB_*` en `.env` y ejecuta `php artisan migrate`.

En el hosting, apunta el dominio a `public/`, sube los assets compilados en `public/build/` y configura `APP_ENV=production`, `APP_DEBUG=false` y `APP_URL` en el entorno.
