<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_home_page_lists_the_five_practice_areas(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('areas', 5));
    }

    #[DataProvider('areas')]
    public function test_each_area_has_its_own_practice_page(string $slug, string $name): void
    {
        $this->get("/practica/{$slug}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Practice')
                ->where('area', $name));
    }

    public function test_an_unknown_area_returns_not_found(): void
    {
        $this->get('/practica/desconocida')->assertNotFound();
    }

    public static function areas(): array
    {
        return [
            ['lectura-critica', 'Lectura crítica'],
            ['matematicas', 'Matemáticas'],
            ['sociales-y-ciudadanas', 'Sociales y ciudadanas'],
            ['ciencias-naturales', 'Ciencias naturales'],
            ['ingles', 'Inglés'],
        ];
    }
}
