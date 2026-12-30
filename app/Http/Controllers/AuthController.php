<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string'],
        ], [
            'email.*' => 'Ingresa un correo electrónico válido.',
            'password.*' => 'Ingresa tu contraseña.',
        ]);

        $credentials['email'] = strtolower($credentials['email']);

        if (! Auth::attempt($credentials)) {
            throw ValidationException::withMessages([
                'email' => 'El correo o la contraseña son incorrectos.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('home'));
    }

    public function register(Request $request): RedirectResponse
    {
        $email = $request->input('email');

        if (is_string($email)) {
            $request->merge(['email' => strtolower($email)]);
        }

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:72', 'confirmed'],
        ], [
            'name.*' => 'Ingresa un nombre de hasta 255 caracteres.',
            'email.*' => 'Ingresa un correo electrónico válido.',
            'email.unique' => 'Ya existe una cuenta con este correo.',
            'password.required' => 'Ingresa una contraseña.',
            'password.min' => 'Usa al menos 8 caracteres.',
            'password.max' => 'Usa como máximo 72 caracteres.',
            'password.confirmed' => 'Las contraseñas deben coincidir.',
        ]);

        if (strlen($data['password']) > 72) {
            throw ValidationException::withMessages([
                'password' => 'La contraseña supera el límite de 72 bytes.',
            ]);
        }

        try {
            $user = User::create($data);
        } catch (UniqueConstraintViolationException) {
            throw ValidationException::withMessages([
                'email' => 'Ya existe una cuenta con este correo.',
            ]);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return to_route('home');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return to_route('home');
    }
}
