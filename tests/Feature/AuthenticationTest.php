<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_can_open_both_forms(): void
    {
        foreach (['login', 'register'] as $mode) {
            $this->get("/$mode")->assertOk()->assertInertia(fn (Assert $page) => $page
                ->component('Auth')
                ->where('mode', $mode)
                ->where('auth.user', null));
        }
    }

    public function test_registration_creates_an_account_and_signs_the_user_in(): void
    {
        $this->post('/register', [
            'name' => 'Estudiante',
            'email' => 'ESTUDIANTE@example.com',
            'password' => 'clave-segura',
            'password_confirmation' => 'clave-segura',
        ])->assertRedirect('/');

        $user = User::where('email', 'estudiante@example.com')->firstOrFail();
        $this->assertTrue(Hash::check('clave-segura', $user->password));
        $this->assertAuthenticatedAs($user);
        $this->get('/login')->assertRedirect('/');
    }

    public function test_duplicate_emails_and_mismatched_passwords_are_rejected(): void
    {
        User::factory()->create(['email' => 'estudiante@example.com']);

        $this->from('/register')->post('/register', [
            'name' => 'Estudiante',
            'email' => 'ESTUDIANTE@example.com',
            'password' => 'clave-segura',
            'password_confirmation' => 'otra-clave',
        ])->assertRedirect('/register')->assertSessionHasErrors(['email', 'password']);

        $this->assertGuest();
        $this->assertDatabaseCount('users', 1);
    }

    public function test_a_user_can_sign_in_and_out(): void
    {
        $user = User::factory()->create(['password' => 'clave-segura']);

        $this->from('/login')->post('/login', [
            'email' => $user->email,
            'password' => 'incorrecta',
        ])->assertRedirect('/login')->assertSessionHasErrors('email');
        $this->assertGuest();

        $this->post('/login', [
            'email' => strtoupper($user->email),
            'password' => 'clave-segura',
        ])->assertRedirect('/');
        $this->assertAuthenticatedAs($user);

        $this->post('/logout')->assertRedirect('/');
        $this->assertGuest();
    }
}
