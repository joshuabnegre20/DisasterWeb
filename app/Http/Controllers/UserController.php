<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
class UserController extends Controller
{
    //

    public function index(){
        if (!Auth::check()) {
            return redirect('/');
        }

        $name = DB::table('users')->where('id',Auth::id())->value('name');
        $email= DB::table('users')->where('id', Auth::id())->value('email');

        return Inertia::render('HomePages/DonorHome',
        [
            'name' => $name,
            'email' => $email
            

        ]
    );
    }

}
