<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
class AdminController extends Controller
{
    public function index(){
        if (!Auth::check()) {
            return redirect('/');
        }

        $userRole = DB::table('users')->where('id', Auth::id())->value('role');
        
        if ($userRole !== 'Admin') {
            return redirect('/dashboard')->with('error', 'Access denied. Admin privileges required.');
        }

        $name = DB::table('users')->where('id', Auth::id())->value('name');
        $donors = DB::table('users')->where('role', 'donor')->select('id','name','email','role', 'status', 'created_at')->get();
       $staffs = DB::table('users') ->where('role', '!=', 'donor') ->where('role', '!=', 'admin')->select('id','name','email','role','status','created_at')->get();
    

        
        return Inertia::render('HomePages/AdminHome',
            [
                'name' => $name,
                'donors' => $donors ?? [],
                'staffs' => $staffs ??[]
            ]
        );
    }

    public function insertStaff(Request $request){

        $defaultPassword = "staffuser";

        DB::table('users')->insert([
            'name' => $request->name,
            'email' => $request->email,
            'role' => $request->role,
            'password' => Hash::make($defaultPassword),
            'created_at' => now()
        ]);

    }
}