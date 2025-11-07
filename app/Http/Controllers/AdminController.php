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
        $donors = DB::table('users')->where('role', 'donor')->select('id','name','email','role', 'status', 'created_at','funds_donated','totalBoxesDonated')->get();
       $staffs = DB::table('users') ->where('role', '!=', 'donor') ->where('role', '!=', 'admin')->select('id','name','email','role','status','created_at', 'department')->get();
        $totalUsers = DB::table('users')->where('role', 'donor')->count();
        $totalStaffs = DB::table('users')->where('role','!=', 'donor')->where('role', '!=','admin')->count();
        $totalFunds = DB::table('funds_donation')->sum('amount');
        $totalBoxes =DB::table('delivery')->sum('quantity');

        $goodsDonators = DB::table('delivery')->select('id','type','description', 'quantity', 'from', 'contact_info', 'to_department' , 'for', 'landmark', 'status', 'created_at', 'address_to_pick')->get();
        $fundsDonators = DB::table('funds_donation')->select('id','donatorsID','to', 'for','payment_method','amount','from','description','created_at')->get();
        $activeDonators = DB::table('users')->where('status', 'Active')->where('role', "donor")->count();


    


        return Inertia::render('HomePages/AdminHome',
            [
                'name' => $name,
                'donors' => $donors ?? [],
                'staffs' => $staffs ??[],
                'totalUsers' => $totalUsers,
                'totalStaffs' =>$totalStaffs,
                'totalFunds' =>$totalFunds,
                'totalBoxes' =>$totalBoxes,
                'goodsDonators' =>$goodsDonators ??[],
                'fundsDonators' => $fundsDonators??[],
                'activeDonators' => $activeDonators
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
            'created_at' => now(),
            'department' =>$request->department
        ]);

    }
    public function updateStaff(Request $request, $id){

        DB::table('users')->where('id', $id)->update([
            'name'=> $request->name,
            'email' => $request->email,
            'role' => $request->role,
            'department' =>$request->department,
        ]);
    }
}