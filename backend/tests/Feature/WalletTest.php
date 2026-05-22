<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Category;
use App\Models\Mission;
use App\Models\Contract;
use App\Models\Dispute;
use App\Services\WalletService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WalletTest extends TestCase
{
    use RefreshDatabase;

    protected $client;
    protected $student;
    protected $admin;
    protected $category;

    protected function setUp(): void
    {
        parent::setUp();

        $this->category = Category::create(['name' => 'Writing', 'icon' => 'edit']);

        $this->client = User::create([
            'first_name' => 'Rich',
            'last_name' => 'Client',
            'email' => 'rich@client.com',
            'password' => bcrypt('password123'),
            'role' => 'client',
            'status' => 'active'
        ]);
        $this->client->wallet()->create(['balance' => 300.00]);

        $this->student = User::create([
            'first_name' => 'Freelancer',
            'last_name' => 'Student',
            'email' => 'free@student.com',
            'password' => bcrypt('password123'),
            'role' => 'student',
            'status' => 'active'
        ]);
        $this->student->wallet()->create(['balance' => 0.00]);

        $this->admin = User::create([
            'first_name' => 'Admin',
            'last_name' => 'Tayssir',
            'email' => 'admin@tayssir.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
            'status' => 'active'
        ]);
    }

    /**
     * Test simulated wallet deposit
     */
    public function test_user_can_deposit_funds()
    {
        $token = $this->client->createToken('auth')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/wallet/deposit', [
                'amount' => 150.00
            ]);

        $response->assertStatus(200);
        $this->assertEquals(450.00, $response->json('balance'));

        $this->assertDatabaseHas('wallets', [
            'user_id' => $this->client->id,
            'balance' => 450.00
        ]);
    }

    /**
     * Test full contract lifecycle from delivery to confirm & release escrow
     */
    public function test_contract_delivery_and_escrow_release()
    {
        $mission = Mission::create([
            'client_id' => $this->client->id,
            'category_id' => $this->category->id,
            'title' => 'Article Copywriting',
            'description' => 'Write a beautiful SEO optimized post.',
            'budget' => 100.00,
            'deadline' => now()->addDays(5),
            'status' => 'in_progress'
        ]);

        // Creating contract and simulating escrow holding (100 locked, leaving 200 client balance)
        $contract = Contract::create([
            'mission_id' => $mission->id,
            'client_id' => $this->client->id,
            'student_id' => $this->student->id,
            'amount' => 100.00,
            'start_date' => now(),
            'status' => 'active'
        ]);

        $walletService = app(WalletService::class);
        $walletService->holdInEscrow($contract);

        // Client balance is now 200
        $this->assertEquals(200.00, $this->client->wallet->fresh()->balance);

        // 1. Student freelancer delivers work
        $studentToken = $this->student->createToken('auth')->plainTextToken;
        $deliveryResponse = $this->withHeader('Authorization', 'Bearer ' . $studentToken)
            ->postJson("/api/contracts/{$contract->id}/deliver");

        $deliveryResponse->assertStatus(200);
        $this->assertEquals('delivered', $contract->fresh()->status);

        // 2. Client confirms delivery
        $this->flushHeaders();
        auth()->forgetGuards();
        $clientToken = $this->client->createToken('auth')->plainTextToken;
        $confirmResponse = $this->withHeader('Authorization', 'Bearer ' . $clientToken)
            ->postJson("/api/contracts/{$contract->id}/confirm");

        $confirmResponse->assertStatus(200);
        
        // Contract is completed, student wallet received 90.00 (90% net after 10% commission), client remains at 200.00
        $this->assertEquals('completed', $contract->fresh()->status);
        $this->assertEquals(90.00, $this->student->wallet->fresh()->balance);
        $this->assertEquals(10.00, $contract->fresh()->commission);
        $this->assertEquals(200.00, $this->client->wallet->fresh()->balance);
    }

    /**
     * Test admin dispute resolution with client refund
     */
    public function test_dispute_resolution_with_client_refund()
    {
        $mission = Mission::create([
            'client_id' => $this->client->id,
            'category_id' => $this->category->id,
            'title' => 'Translation Mission',
            'description' => 'Translate code structure.',
            'budget' => 100.00,
            'deadline' => now()->addDays(5),
            'status' => 'in_progress'
        ]);

        $contract = Contract::create([
            'mission_id' => $mission->id,
            'client_id' => $this->client->id,
            'student_id' => $this->student->id,
            'amount' => 100.00,
            'start_date' => now(),
            'status' => 'active'
        ]);

        // Hold 100.00 in escrow from client
        $walletService = app(WalletService::class);
        $walletService->holdInEscrow($contract);

        // Open dispute
        $dispute = Dispute::create([
            'contract_id' => $contract->id,
            'opened_by' => $this->client->id,
            'reason' => 'Poor translation quality.',
            'status' => 'open'
        ]);
        $contract->update(['status' => 'disputed']);

        // Admin resolves dispute in favor of client (refund)
        $adminToken = $this->admin->createToken('auth')->plainTextToken;
        $resolveResponse = $this->withHeader('Authorization', 'Bearer ' . $adminToken)
            ->postJson("/api/admin/disputes/{$dispute->id}/resolve", [
                'action' => 'refund_to_client'
            ]);

        $resolveResponse->assertStatus(200);

        // Check outcomes: Contract status cancelled, client refunded back to 300.00, student remains at 0.00
        $this->assertEquals('cancelled', $contract->fresh()->status);
        $this->assertEquals(300.00, $this->client->wallet->fresh()->balance);
        $this->assertEquals(0.00, $this->student->wallet->fresh()->balance);
        $this->assertEquals('resolved', $dispute->fresh()->status);
    }

    /**
     * Test student withdrawal requests and admin moderation (approval and rejection)
     */
    public function test_student_withdrawal_requests_and_admin_moderation()
    {
        // 1. Give student some balance
        $studentWallet = $this->student->wallet;
        $studentWallet->balance = 500.00;
        $studentWallet->save();

        // 2. Student requests 200.00 withdrawal
        $studentToken = $this->student->createToken('auth')->plainTextToken;
        $requestResponse = $this->withHeader('Authorization', 'Bearer ' . $studentToken)
            ->postJson('/api/wallet/withdraw', [
                'amount' => 200.00,
                'bank_details' => 'RIB 123456789012345678901234'
            ]);

        $requestResponse->assertStatus(200);
        // Balance should be deducted instantly to pending status
        $this->assertEquals(300.00, $this->student->wallet->fresh()->balance);
        
        $withdrawalRequest = \App\Models\WithdrawalRequest::first();
        $this->assertNotNull($withdrawalRequest);
        $this->assertEquals(200.00, $withdrawalRequest->amount);
        $this->assertEquals('pending', $withdrawalRequest->status);

        // 3. Admin approves withdrawal
        $this->flushHeaders();
        auth()->forgetGuards();
        $adminToken = $this->admin->createToken('auth')->plainTextToken;
        $approveResponse = $this->withHeader('Authorization', 'Bearer ' . $adminToken)
            ->postJson("/api/admin/withdrawals/{$withdrawalRequest->id}/approve");

        $approveResponse->assertStatus(200);
        $this->assertEquals('approved', $withdrawalRequest->fresh()->status);
        // Student balance stays at 300.00
        $this->assertEquals(300.00, $this->student->wallet->fresh()->balance);

        // 4. Create another request to test reject
        $this->flushHeaders();
        auth()->forgetGuards();
        $requestResponse2 = $this->withHeader('Authorization', 'Bearer ' . $studentToken)
            ->postJson('/api/wallet/withdraw', [
                'amount' => 100.00,
                'bank_details' => 'RIB 123456789012345678901234'
            ]);
        $requestResponse2->assertStatus(200);
        $this->assertEquals(200.00, $this->student->wallet->fresh()->balance);

        $withdrawalRequest2 = \App\Models\WithdrawalRequest::where('status', 'pending')->first();
        $this->assertNotNull($withdrawalRequest2);

        // 5. Admin rejects withdrawal
        $this->flushHeaders();
        auth()->forgetGuards();
        $rejectResponse = $this->withHeader('Authorization', 'Bearer ' . $adminToken)
            ->postJson("/api/admin/withdrawals/{$withdrawalRequest2->id}/reject");

        $rejectResponse->assertStatus(200);
        $this->assertEquals('rejected', $withdrawalRequest2->fresh()->status);
        // Student balance gets refunded back to 300.00
        $this->assertEquals(300.00, $this->student->wallet->fresh()->balance);
    }
}
