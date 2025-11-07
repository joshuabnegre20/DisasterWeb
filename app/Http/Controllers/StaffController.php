<?php

namespace App\Http\Controllers;

use App\Mail\ThanksMail;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class StaffController extends Controller
{
    //

    public function index(){

        $role = DB::table('users')->where('id', Auth::id() )->value('role') ;
        $news = DB::table('report')->select('id', 'address', 'landmark','image','description', 'created_at', 'department','posted_by')->get();
        $deliveries = DB::table('delivery')->select('id','type','description', 'quantity', 'from', 'contact_info', 'to_department' , 'for', 'landmark', 'status', 'created_at', 'address_to_pick')->get();
        $totalQuantity = DB::table('delivery')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfMedicalSupplies = DB::table('delivery')->where('type', 'medical')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfTools = DB::table('delivery')->where('type', 'tools')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfFood = DB::table('delivery')->where('type', 'food')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfClothing = DB::table('delivery')->where('type', 'clothing')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfShelter = DB::table('delivery')->where('type', 'shelter')->where('status',  'ready_for_pickup')->sum('quantity');
        $totalOfOther = DB::table('delivery')->where('type', 'other')->where('status',  'ready_for_pickup')->sum('quantity');


       return Inertia::render('HomePages/StaffHome',[
        'role' => $role,
        'news' => $news ??[],
        'deliveries' =>  $deliveries ??[],
        'totalInventory' => $totalQuantity,
        'totalOfMedicalSupplies' => (int) $totalOfMedicalSupplies,
        'totalOfTools' => (int) $totalOfTools,
        'totalOfShelter' => (int) $totalOfShelter,
        'totalOfClothing' =>(int) $totalOfClothing,
        'totalOfFood' => (int) $totalOfFood,
        'totalOfOther' => (int) $totalOfOther
       ]);
    }
 
    public function AddPost(Request $request){
$imagePath = null;

        $user = DB::table('users')->where('id', Auth::id())->value('name');
         $department = DB::table('users')->where('id', Auth::id())->value('department');

    if ($request->hasFile('image')) {
       
        $imagePath = $request->file('image')->store('images', 'public');
    }
        DB::table('report')->insert([
            'address' => $request->area.' '.$request->subArea,
            'landmark' => $request->landmark,
            'image' => $imagePath,
            'description' => $request->description,
            'created_at' => now(),
            'department' => $department,
            'posted_by' => $user
        
        ]);

    }

    public function AddDelivery(Request $request){

       $userID = DB::table('users')->where('id',$request->donatorsID)->value('id');

        DB::table('delivery')->insert([
            'type' => $request->category,
            'description' => $request->description,
            'quantity' => $request->quantity,
            'from' => $request->donatedBy,
            'contact_info' => $request->contactInfo,
            'to_department' => $request->donationTo,
            'for' => $request->for,
            'landmark' => $request->landmark,
            'created_at' => now(),
            'address_to_pick' => $request->addressToPick,
            'from_id' => $userID,
            

        ]);

        $totalBoxes = DB::table('delivery')->where('from_id', $userID)->sum('quantity');

        DB::table('users')->where('id', $userID)->update([
            'totalBoxesDonated' => $totalBoxes
        ]);

    }
    public function UpdateStatusToInTransit($id){

        $status = DB::table('delivery')->where('id', $id)->value('status');

        switch($status){
            case 'ready_for_pickup':
                 DB::table('delivery')->where('id', $id)->update([
            'status'=> 'in_transit'
        ]);
        break;
        case 'in_transit' :
               DB::table('delivery')->where('id', $id)->update([
            'status'=> 'delivered'
        ]);

        }
       
    }
    public function payment(Request $request){



        Mail::to($request->email)->send(new ThanksMail($request->email, $request->amount ));

      

        DB::table('funds_donation')->insert([
            'donatorsID' => $request->donatorsID,
            'to' => $request->donationTo,
            'for' => $request->for,
            'payment_method' => $request->payment_method,
            'amount' => $request->amount ,
            'from' => $request->from,
            'description' => $request->description,
            'created_at'=> now()
        ]);
        $totalFunds = DB::table('funds_donation')->where('donatorsID', $request->donatorsID )->sum('amount');
          //DB::table('users') ->where('id', $request->donatorsID)->increment('funds_donated', $totalFunds);
          DB::table('users')->where('id', $request->donatorsID)->update([
            'funds_donated' => $totalFunds
          ]);
    }
}
 