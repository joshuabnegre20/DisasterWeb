<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
   public function createPaymentIntent(Request $request)
{
    try {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:1',
            'payment_method' => 'required|string|in:gcash,card,bank',
            // ... other validation
        ]);

        // TEMPORARY: Disable GCash payments entirely
        if ($validated['payment_method'] === 'gcash') {
            return response()->json([
                'success' => false,
                'error' => 'GCash payments are temporarily unavailable. Please use another payment method.'
            ], 400);
        }

        // Handle other payment methods or return error
        return response()->json([
            'success' => false,
            'error' => 'Please select a valid payment method'
        ], 400);

    } catch (\Exception $e) {
        Log::error('Payment error: ' . $e->getMessage());
        return response()->json([
            'success' => false,
            'error' => 'Payment processing failed'
        ], 500);
    }
}

    private function createRealPayment($paymentData)
    {
        // Implement your real payment gateway logic here
        // For now, return a placeholder or disable GCash in production
        
        if (app()->environment('production')) {
            // In production, you might want to disable GCash if not implemented
            throw new \Exception('GCash payment is currently unavailable');
        }
        
        // For staging/testing, you can still use test URL
        return route('payment.test-checkout', [
            'amount' => $paymentData['amount'],
            'description' => $paymentData['description'] ?? 'Donation',
            'donor_name' => $paymentData['donor_name'],
            'return_url' => route('payment.callback')
        ]);
    }

    // ... your other methods
}