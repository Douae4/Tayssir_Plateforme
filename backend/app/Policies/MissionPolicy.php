<?php
namespace App\Policies;

use App\Models\User;
use App\Models\Mission;
use Illuminate\Auth\Access\HandlesAuthorization;

class MissionPolicy
{
    use HandlesAuthorization;

    public function update(User $user, Mission $mission): bool
    {
        return $user->id === $mission->client_id;
    }

    public function delete(User $user, Mission $mission): bool
    {
        return $user->id === $mission->client_id;
    }

    public function apply(User $user, Mission $mission): bool
    {
        return $user->role === 'student' && in_array($user->status, ['active', 'pending']);
    }
}
