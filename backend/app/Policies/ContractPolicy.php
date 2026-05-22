<?php
namespace App\Policies;

use App\Models\User;
use App\Models\Contract;
use Illuminate\Auth\Access\HandlesAuthorization;

class ContractPolicy
{
    use HandlesAuthorization;

    public function view(User $user, Contract $contract): bool
    {
        return $user->id === $contract->client_id || $user->id === $contract->student_id || $user->role === 'admin';
    }

    public function deliver(User $user, Contract $contract): bool
    {
        return $user->id === $contract->student_id && $contract->status === 'active';
    }

    public function confirm(User $user, Contract $contract): bool
    {
        return $user->id === $contract->client_id && in_array($contract->status, ['active', 'delivered']);
    }

    public function dispute(User $user, Contract $contract): bool
    {
        return ($user->id === $contract->client_id || $user->id === $contract->student_id) && in_array($contract->status, ['active', 'delivered']);
    }
}
