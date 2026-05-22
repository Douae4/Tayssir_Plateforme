<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\StudentVerification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test client registration
     */
    public function test_client_registration_successful()
    {
        $response = $this->postJson('/api/register', [
            'first_name' => 'John',
            'last_name' => 'Doe',
            'email' => 'john@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'client',
            'phone' => '+212600000000',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'access_token',
                'token_type',
                'user' => ['id', 'first_name', 'last_name', 'email', 'role']
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'john@example.com',
            'role' => 'client',
            'status' => 'active'
        ]);
    }

    /**
     * Test student registration with mandatory file uploads
     */
    public function test_student_registration_requires_files()
    {
        Storage::fake('public');

        $diploma = UploadedFile::fake()->create('diploma.pdf', 500);
        $card = UploadedFile::fake()->image('card.png');

        $response = $this->postJson('/api/register', [
            'first_name' => 'Jane',
            'last_name' => 'Student',
            'email' => 'jane@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'student',
            'phone' => '+212611111111',
            'school_name' => 'ENSA',
            'date_of_birth' => '2002-10-24',
            'diploma_file' => $diploma,
            'student_card' => $card,
        ]);

        $response->assertStatus(201);
        
        $this->assertDatabaseHas('users', [
            'email' => 'jane@example.com',
            'role' => 'student',
            'status' => 'pending' // Students start as pending until verified
        ]);

        $this->assertDatabaseHas('student_verifications', [
            'school_name' => 'ENSA',
        ]);
    }

    /**
     * Test login endpoint
     */
    public function test_login_successful()
    {
        $user = User::create([
            'first_name' => 'Mehdi',
            'last_name' => 'Bennani',
            'email' => 'mehdi@example.com',
            'password' => bcrypt('password123'),
            'role' => 'client',
            'status' => 'active'
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'mehdi@example.com',
            'password' => 'password123'
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'access_token',
                'user' => ['id', 'email', 'role']
            ]);
    }

    /**
     * Test login fails for suspended accounts
     */
    public function test_login_fails_for_suspended_user()
    {
        $user = User::create([
            'first_name' => 'Suspended',
            'last_name' => 'User',
            'email' => 'suspended@example.com',
            'password' => bcrypt('password123'),
            'role' => 'student',
            'status' => 'suspended'
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'suspended@example.com',
            'password' => 'password123'
        ]);

        $response->assertStatus(403)
            ->assertJsonPath('message', 'Account suspended. Please contact support.');
    }

    /**
     * Test me profile details and logout
     */
    public function test_me_profile_and_logout()
    {
        $user = User::create([
            'first_name' => 'Sara',
            'last_name' => 'Test',
            'email' => 'sara@example.com',
            'password' => bcrypt('password123'),
            'role' => 'client',
            'status' => 'active'
        ]);

        $token = $user->createToken('test_token')->plainTextToken;

        // Test Profile fetch
        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/me');

        $response->assertStatus(200)
            ->assertJsonStructure(['user' => ['id', 'full_name', 'email']]);

        // Test Settings Update
        $settingsResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->putJson('/api/settings', [
                'language' => 'en',
                'dark_mode' => true
            ]);

        $settingsResponse->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'email' => 'sara@example.com',
            'language' => 'en',
            'dark_mode' => true
        ]);

        // Test Logout
        $logoutResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/logout');

        $logoutResponse->assertStatus(200);
    }
}
