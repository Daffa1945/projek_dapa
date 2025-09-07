<?php

// routes/web.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

Route::post('/login', function (Request $request) {
    $creds = $request->validate(['email'=>'required|email','password'=>'required']);
    if (!Auth::attempt($creds, true)) {
        throw ValidationException::withMessages(['email'=>'Kredensial salah']);
    }
    $request->session()->regenerate();
    return response()->json(['user'=>auth()->user()]);
});

Route::post('/logout', function (Request $request) {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return response()->json(['message'=>'ok']);
});

