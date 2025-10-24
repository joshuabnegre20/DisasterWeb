<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class StaffController extends Controller
{
    //

    public function index(){

        $role = DB::table('users')->where('id', Auth::id() )->value('role') ;

       return Inertia::render('HomePages/StaffHome',[
        'role' => $role
       ]);
    }
}
