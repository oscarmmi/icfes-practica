<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class PracticeController extends Controller
{
    private const AREAS = [
        'lectura-critica' => 'Lectura crítica',
        'matematicas' => 'Matemáticas',
        'sociales-y-ciudadanas' => 'Sociales y ciudadanas',
        'ciencias-naturales' => 'Ciencias naturales',
        'ingles' => 'Inglés',
    ];

    public function index(): Response
    {
        return Inertia::render('Home', ['areas' => self::AREAS]);
    }

    public function show(string $area): Response
    {
        abort_unless(isset(self::AREAS[$area]), 404);

        return Inertia::render('Practice', [
            'area' => self::AREAS[$area],
            'slug' => $area,
            'areas' => self::AREAS,
        ]);
    }
}
