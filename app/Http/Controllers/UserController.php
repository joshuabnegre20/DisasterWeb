<?php

namespace App\Http\Controllers;

use App\Mail\GetVerification;
use App\Models\UserModel;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    //

    public function index(){
        if (!Auth::check()) {
            return redirect('/');
        }

        $user = UserModel::select('*')->with('delivery')->where('id',Auth::id())->first();

        $name = $user->name;
        $email = $user->email;
        $contact_no = $user->contact_no;
        $address = $user->address;
        $totalFunds = $user->funds_donated;

           $totalFunds = DB::table('funds_donation')->where('donatorsID', Auth::id())->sum('amount');

        /*$name = DB::table('users')->where('id',Auth::id())->value('name');
        $email= DB::table('users')->where('id', Auth::id())->value('email');
        $contact_no = DB::table('users')->where('id', Auth::id())->value('contact_no');
        $address = DB::table('users')->where('id', Auth::id())->value('address');*/

        $news = DB::table('report')->select('id', 'address', 'landmark','image','description', 'created_at', 'department','posted_by')->get();
        $donation = DB::table('delivery')->where('from', $name)->select('id','type','description', 'quantity', 'to_department', 'landmark', 'status', 'created_at', 'contact_info')->get();
       $fundsDonation = DB::table('funds_donation')->where('donatorsID', Auth::id())->select('id','to','for','payment_method','amount','from','description','created_at')->get();
      
       
        return Inertia::render('HomePages/DonorHome',
        [
            'delivery' => $user->delivery,
            'name' => $name,
            'email' => $email,
            'news' => $news ??[],
            'donation' => $donation ??[],
            'address' => $address,
            'contact_no'=> $contact_no,
            'id' => Auth::id(),
            'totalFunds' => $totalFunds,
            'fundsDonation' => $fundsDonation??[]

    ]
    );
    }

    public function getVerificationCode(Request $request){
         Mail::to($request->email)->send((new GetVerification($request->code)));
    }

    public function updateUserPassword(Request $request){

        DB::table('users')->where('id', Auth::id())->update([
            'password' => Hash::make($request->newPassword)
        ]);

    }

    public function updateUserInformation(Request $request){



        DB::table('users')->where('id',Auth::id())->update([
            'name' => $request->name,
            'contact_no' => $request->phone,
            'address' =>$request->address
        ]);

    }


    

}
