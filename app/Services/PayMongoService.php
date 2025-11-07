<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PayMongoService
{
    protected $secretKey;
    protected $baseUrl = 'https://api.paymongo.com/v1';

    public function __construct()
    {
        $this->secretKey = config('services.paymongo.secret_key');
    }

    public function createTestGcashPayment($amount, $description, $returnUrl, $metadata = [])
    {
        Log::info('Creating TEST GCash payment', [
            'amount' => $amount,
            'description' => $description,
            'returnUrl' => $returnUrl,
            'metadata' => $metadata
        ]);

        // Generate a fake checkout URL that simulates GCash flow
        $testCheckoutUrl = url('/payment/test-gcash-checkout?' . http_build_query([
            'amount' => $amount,
            'description' => $description,
            'donor_name' => $metadata['donor_name'] ?? 'Test Donor',
            'return_url' => $returnUrl
        ]));

        Log::info('Test checkout URL generated:', ['url' => $testCheckoutUrl]);

        return [
            'success' => true,
            'checkout_url' => $testCheckoutUrl,
            'id' => 'test_source_' . uniqid(),
            'payment_intent_id' => 'test_pi_' . uniqid(),
            'amount' => $amount,
            'test_mode' => true
        ];
    }

    public function createGcashPayment($amount, $description, $returnUrl, $metadata = [])
    {
        // For now, just use test mode
        return $this->createTestGcashPayment($amount, $description, $returnUrl, $metadata);
    }

    public function createPaymentIntent($amount, $description, $metadata = [])
    {
        return [
            'success' => false,
            'error' => 'Card payments not implemented yet'
        ];
    }

    public function retrievePaymentIntent($id)
    {
        return null;
    }
}