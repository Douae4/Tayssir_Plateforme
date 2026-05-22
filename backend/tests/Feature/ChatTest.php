<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ChatTest extends TestCase
{
    use RefreshDatabase;

    protected $client;
    protected $student;

    protected function setUp(): void
    {
        parent::setUp();

        $this->client = User::create([
            'first_name' => 'Sara',
            'last_name' => 'Chatter',
            'email' => 'sara@chat.com',
            'password' => bcrypt('password123'),
            'role' => 'client',
            'status' => 'active'
        ]);

        $this->student = User::create([
            'first_name' => 'Youssef',
            'last_name' => 'Chatter',
            'email' => 'youssef@chat.com',
            'password' => bcrypt('password123'),
            'role' => 'student',
            'status' => 'active'
        ]);
    }

    /**
     * Test initiating a conversation
     */
    public function test_user_can_initialize_conversation()
    {
        $token = $this->client->createToken('auth')->plainTextToken;

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/conversations', [
                'recipient_id' => $this->student->id
            ]);

        $response->assertStatus(201)
            ->assertJsonStructure(['conversation' => ['id', 'other_user']]);

        $this->assertDatabaseHas('conversation_users', [
            'user_id' => $this->client->id
        ]);
        $this->assertDatabaseHas('conversation_users', [
            'user_id' => $this->student->id
        ]);
    }

    /**
     * Test sending messages and seeing them
     */
    public function test_message_sending_and_reading()
    {
        $conversation = Conversation::create();
        $conversation->users()->attach([$this->client->id, $this->student->id]);

        $token = $this->student->createToken('auth')->plainTextToken;

        // 1. Send message
        $sendResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson("/api/conversations/{$conversation->id}/messages", [
                'message' => 'Hello Client, I have started working on the logo.'
            ]);

        $sendResponse->assertStatus(201);
        $this->assertDatabaseHas('messages', [
            'conversation_id' => $conversation->id,
            'sender_id' => $this->student->id,
            'message' => 'Hello Client, I have started working on the logo.'
        ]);

        $message = Message::first();

        // 2. Client marks the message as seen
        $this->flushHeaders();
        auth()->forgetGuards();
        $clientToken = $this->client->createToken('auth')->plainTextToken;
        $seenResponse = $this->withHeader('Authorization', 'Bearer ' . $clientToken)
            ->postJson("/api/messages/{$message->id}/seen");

        $seenResponse->assertStatus(200);
        $this->assertNotNull($message->fresh()->seen_at);
    }
}
