<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use App\Models\Message;
use App\Models\User;
use App\Http\Resources\ConversationResource;
use App\Http\Resources\MessageResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Exception;

class MessageController extends Controller
{
    /**
     * List active conversations for the authenticated user
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        $conversations = Conversation::whereHas('users', function ($q) use ($user) {
            $q->where('user_id', $user->id);
        })
        ->with(['users', 'messages' => function ($q) {
            $q->latest();
        }])
        ->latest('updated_at')
        ->get();

        return ConversationResource::collection($conversations);
    }

    /**
     * Start a new conversation thread with another user
     */
    public function createConversation(Request $request)
    {
        $validated = $request->validate([
            'recipient_id' => 'required|exists:users,id'
        ]);

        $user = $request->user();
        if ($user->role === 'student' && $user->status !== 'active' && $user->status !== 'pending') {
            return response()->json(['message' => 'Only registered student accounts can start conversations.'], 403);
        }

        $senderId = $user->id;
        $recipientId = $validated['recipient_id'];

        if ($senderId === (int)$recipientId) {
            return response()->json(['message' => 'You cannot start a conversation with yourself.'], 400);
        }

        try {
            $conversation = DB::transaction(function () use ($senderId, $recipientId) {
                // Check if a conversation already exists between these two users
                $existing = Conversation::whereHas('users', function ($q) use ($senderId) {
                    $q->where('user_id', $senderId);
                })
                ->whereHas('users', function ($q) use ($recipientId) {
                    $q->where('user_id', $recipientId);
                })
                ->first();

                if ($existing) {
                    return $existing;
                }

                // Create new conversation
                $conversation = Conversation::create();
                
                // Link participants
                $conversation->users()->attach([$senderId, $recipientId]);

                return $conversation;
            });

            return response()->json([
                'conversation' => new ConversationResource($conversation->load('users'))
            ], 201);

        } catch (Exception $e) {
            return response()->json(['message' => 'Failed to initialize conversation: ' . $e->getMessage()], 500);
        }
    }

    /**
     * Fetch message history inside a conversation
     */
    public function show(Request $request, Conversation $conversation)
    {
        $this->authorize('view', $conversation);

        $messages = $conversation->messages()
            ->latest()
            ->paginate(30);

        return MessageResource::collection($messages);
    }

    /**
     * Send a text message or file attachment inside a conversation
     */
    public function store(Request $request, Conversation $conversation)
    {
        $this->authorize('message', $conversation);

        $user = $request->user();
        if ($user->role === 'student' && $user->status !== 'active' && $user->status !== 'pending') {
            return response()->json(['message' => 'Only registered student accounts can send messages.'], 403);
        }

        $validated = $request->validate([
            'message' => 'required_without:attachment|nullable|string',
            'attachment' => 'nullable|file|max:5120' // 5MB limit
        ]);

        $attachmentPath = null;
        if ($request->hasFile('attachment')) {
            $attachmentPath = $request->file('attachment')->store('chat_attachments', 'public');
        }

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'sender_id' => $request->user()->id,
            'message' => $validated['message'] ?? null,
            'attachment' => $attachmentPath
        ]);

        // Create message notification for recipient
        $recipient = $conversation->users()->where('user_id', '!=', $user->id)->first();
        if ($recipient) {
            \App\Models\Notification::create([
                'user_id' => $recipient->id,
                'type' => 'message',
                'icon' => '💬',
                'text' => 'Nouveau message de ' . $user->first_name . ' ' . $user->last_name,
                'read' => false
            ]);
        }

        // Update updated_at timestamp on conversation
        $conversation->touch();

        return response()->json([
            'message' => new MessageResource($message)
        ], 201);
    }

    /**
     * Mark a specific message as seen
     */
    public function markAsSeen(Request $request, Message $message)
    {
        // Check if message belongs to a conversation the user is in
        $inConversation = $message->conversation->users()->where('user_id', $request->user()->id)->exists();

        if (!$inConversation) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        // Only mark as seen if the user is the recipient, not the sender
        if ($message->sender_id !== $request->user()->id && is_null($message->seen_at)) {
            $message->seen_at = now();
            $message->save();
        }

        return response()->json(['message' => 'Message marked as seen.']);
    }
}
