<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Category;
use App\Models\Mission;
use App\Models\MissionApplication;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MissionTest extends TestCase
{
    use RefreshDatabase;

    protected $client;
    protected $activeStudent;
    protected $pendingStudent;
    protected $category;

    protected function setUp(): void
    {
        parent::setUp();

        $this->category = Category::create(['name' => 'IT', 'icon' => 'code']);

        $this->client = User::create([
            'first_name' => 'Boss',
            'last_name' => 'Client',
            'email' => 'client@boss.com',
            'password' => bcrypt('password123'),
            'role' => 'client',
            'status' => 'active'
        ]);

        $this->activeStudent = User::create([
            'first_name' => 'Active',
            'last_name' => 'Student',
            'email' => 'active@student.com',
            'password' => bcrypt('password123'),
            'role' => 'student',
            'status' => 'active'
        ]);

        $this->pendingStudent = User::create([
            'first_name' => 'Pending',
            'last_name' => 'Student',
            'email' => 'pending@student.com',
            'password' => bcrypt('password123'),
            'role' => 'student',
            'status' => 'pending'
        ]);
    }

    /**
     * Test mission creation
     */
    public function test_client_can_create_mission()
    {
        $token = $this->client->createToken('auth')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/missions', [
                'category_id' => $this->category->id,
                'title' => 'Build a React Website',
                'description' => 'We need a highly reactive website.',
                'budget' => 150.00,
                'deadline' => now()->addDays(7)->format('Y-m-d'),
                'experience_level' => 'intermediate',
            ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('missions', [
            'title' => 'Build a React Website',
            'budget' => 150.00,
            'client_id' => $this->client->id
        ]);
    }

    /**
     * Test mission application permissions
     */
    public function test_student_application_status_constraints()
    {
        $mission = Mission::create([
            'client_id' => $this->client->id,
            'category_id' => $this->category->id,
            'title' => 'Laravel Project',
            'description' => 'Build backend services.',
            'budget' => 200.00,
            'deadline' => now()->addDays(10),
            'status' => 'open'
        ]);

        // 1. Pending student application fails
        $pendingToken = $this->pendingStudent->createToken('auth')->plainTextToken;
        $pendingResponse = $this->withHeader('Authorization', 'Bearer ' . $pendingToken)
            ->postJson("/api/missions/{$mission->id}/apply", [
                'proposal' => 'I would love to help you build the backend.',
                'proposed_price' => 180.00
            ]);

        $pendingResponse->assertStatus(403);

        // 2. Active student application succeeds
        $this->flushHeaders();
        auth()->forgetGuards();
        $activeToken = $this->activeStudent->createToken('auth')->plainTextToken;
        $activeResponse = $this->withHeader('Authorization', 'Bearer ' . $activeToken)
            ->postJson("/api/missions/{$mission->id}/apply", [
                'proposal' => 'Experienced Laravel dev ready to assist you.',
                'proposed_price' => 200.00
            ]);

        $activeResponse->assertStatus(201);
        $this->assertDatabaseHas('mission_applications', [
            'mission_id' => $mission->id,
            'student_id' => $this->activeStudent->id,
            'proposed_price' => 200.00
        ]);
    }

    /**
     * Test accepting an application creates contract
     */
    public function test_client_accepting_proposal_creates_contract()
    {
        $mission = Mission::create([
            'client_id' => $this->client->id,
            'category_id' => $this->category->id,
            'title' => 'Design Logo',
            'description' => 'Professional logo design.',
            'budget' => 50.00,
            'deadline' => now()->addDays(5),
            'status' => 'open'
        ]);

        // Fund client wallet
        $this->client->wallet()->create(['balance' => 100.00]);

        $application = MissionApplication::create([
            'mission_id' => $mission->id,
            'student_id' => $this->activeStudent->id,
            'proposal' => 'Design assets ready.',
            'proposed_price' => 50.00,
            'status' => 'pending'
        ]);

        $token = $this->client->createToken('auth')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson("/api/applications/{$application->id}/accept");

        $response->assertStatus(200);

        // Check wallet hold deduction (50 locked, leaving 50 balance)
        $this->assertDatabaseHas('wallets', [
            'user_id' => $this->client->id,
            'balance' => 50.00
        ]);

        // Check contract creation
        $this->assertDatabaseHas('contracts', [
            'mission_id' => $mission->id,
            'client_id' => $this->client->id,
            'student_id' => $this->activeStudent->id,
            'amount' => 50.00,
            'status' => 'active'
        ]);

        // Check mission status updated
        $this->assertEquals('in_progress', $mission->fresh()->status);
    }
}
