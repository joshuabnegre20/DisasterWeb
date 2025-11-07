<?php

namespace App\Http\Controllers;

use App\Mail\CreatedAccount;
use App\Mail\TestMailer;
use App\Mail\GetVerification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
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
            
            DB::table('users')->where('id', Auth::id())->update([
                'status' => 'Active'
            ]);

            //$password = DB::table('users')->where('email', $request->email)->value('password');

           Mail::to($request->email)->send(new TestMailer($request->email));
            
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

        Mail::to($request->email)->send(new CreatedAccount($request->email));

        DB::table('users')->insert([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'address' => $request->region . ','. $request->province.','. $request->municipality,
            'landmark' => $request->landmark,
            'contact_no' =>$request->contact_no
        ]);

       
        return redirect()->route('home');
    }
    public function logout(Request $request, $id)
    {

         DB::table('users')->where('id', $id)->update([
                'status' => 'Offline'
            ]);

        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }

    public function verify(Request $request){

       Mail::to($request->email)->send(new GetVerification($request->verification_code));

       DB::table('users')->where('email', $request->email)->update([
        'verification-code' => $request->verification_code,
        'password' => Hash::make($request->verification_code)
       ]);

    }

    public function LogVerified(Request $request){

         $credentials = $request->only('email', 'password');
        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            
           
            $user = Auth::user();
            $userRole = DB::table('users')->where('id', $user->id)->value('role');
            
            //$password = DB::table('users')->where('email', $request->email)->value('password');

            Mail::to($request->email)->send(new TestMailer($request->email));
            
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
    }
    function resetPass(Request $request){
       

        DB::table('users')->where('email', $request->email)->update([
            'password' => Hash::make($request->password)
        ]);
 
        return Inertia::render('/');
       
}
}
