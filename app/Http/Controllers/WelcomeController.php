<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class WelcomeController extends Controller
{
     public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            
           
            $user = Auth::user();
            $userRole = DB::table('users')->where('id', $user->id)->value('role');
            
            
            switch ($userRole) {
                case 'Admin':
                    return redirect()->route('admin.dashboard');
                case 'donor':
                    return redirect()->route('donor.home');
                case 'Delivery Boy':
                case 'IT Specialist':
                case 'Logistics Manager':
                    return redirect()->route('staff.home');
                default:
                    return redirect()->route('/');
            }
        }

        
        return back()->withErrors(['email' => 'Invalid credentials.']);
    }
    public function register(Request $request)
    {
        DB::table('users')->insert([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
        ]);

       
        return redirect()->route('home');
    }
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }
}
