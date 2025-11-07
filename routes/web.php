<?php

use App\Http\Controllers\UserController;
use App\Http\Controllers\WelcomeController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\PaymentController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Middleware;
use Laravel\Fortify\Features;


Route::get('/', function () {
     $news = DB::table('report')->select('id', 'address', 'landmark','image','description', 'created_at', 'department','posted_by')->get();
    return Inertia::render('welcome', ['news' => $news ?? [] ], [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

//Authenticated Routes
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    
    Route::get('/DonorHome', [UserController::class, 'index'])->name('donor.home');

    Route::get('/StaffHome', [StaffController::class, 'index'])->name('staff.home');
    
    Route::post('/logout/{id}', [WelcomeController::class, 'logout'])->name('logout');
     Route::get('/admin', [AdminController::class, 'index'])->name('admin.dashboard');
});

Route::post('/addStaff', [AdminController::class, 'insertStaff']);
Route::post('/addPost', [StaffController::class, 'AddPost']);
Route::post('/addToDelivery', [StaffController::class, 'AddDelivery']);
Route::post('/UpdateStatusToInTransit/{id}', [StaffController:: class, 'UpdateStatusToInTransit']);
Route::post('/register', [WelcomeController::class, 'register']);
Route::post('/login', [WelcomeController::class, 'login']);

Route::post('/PayOnline', [PaymentController::class, 'createPayment'])
    ->withoutMiddleware([Middleware::class]);
   Route::post('/attach-payment', [PaymentController::class, 'attachPayment']);

Route::post('/create-method', [PaymentController::class, 'createMethod']);
Route::post('/create-payment-intent', [PaymentController::class, 'createPaymentIntent'])->name('payment.create');
Route::get('/payment/callback', [PaymentController::class, 'paymentCallback'])->name('payment.callback');
Route::get('/payment/status/{donationId}', [PaymentController::class, 'checkPaymentStatus'])->name('payment.status');
Route::post('/PayOnline', [PaymentController::class, 'createPaymentIntent']);
Route::post('/pay', [StaffController::class, 'payment']);

Route::post('/code-verification', [WelcomeController::class, 'verify']);
Route::post('/verify-code',[WelcomeController::class, 'LogVerified']);
Route::post('/reset-password', [WelcomeController::class, 'resetPass']);
Route::post('/getPaymentCode', [UserController::class , 'getVerificationCode']);
Route::post('/updateStaff/{id}',[AdminController::class, 'updateStaff']);
Route::post('/updatePassword',[UserController::class, 'updateUserPassword']);
Route::post('/updateInfo', [UserController::class, 'updateUserInformation']);
Route::get('/forgot', function(){
return Inertia::render('HomePages/Verification');
});
require __DIR__ . '/settings.php';
