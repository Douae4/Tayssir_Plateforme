<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'gitlab_url')) {
                $table->string('gitlab_url')->nullable();
            }
            if (!Schema::hasColumn('users', 'behance_url')) {
                $table->string('behance_url')->nullable();
            }
            if (!Schema::hasColumn('users', 'dribbble_url')) {
                $table->string('dribbble_url')->nullable();
            }
            if (!Schema::hasColumn('users', 'education')) {
                $table->json('education')->nullable();
            }
            if (!Schema::hasColumn('users', 'experiences')) {
                $table->json('experiences')->nullable();
            }
            if (!Schema::hasColumn('users', 'languages')) {
                $table->json('languages')->nullable();
            }
            if (!Schema::hasColumn('users', 'certifications')) {
                $table->json('certifications')->nullable();
            }
        });

        Schema::table('mission_applications', function (Blueprint $table) {
            if (!Schema::hasColumn('mission_applications', 'estimated_days')) {
                $table->unsignedInteger('estimated_days')->nullable()->after('proposed_price');
            }
        });

        Schema::table('reviews', function (Blueprint $table) {
            if (!Schema::hasColumn('reviews', 'quality_rating')) {
                $table->tinyInteger('quality_rating')->nullable()->after('rating');
            }
            if (!Schema::hasColumn('reviews', 'deadline_rating')) {
                $table->tinyInteger('deadline_rating')->nullable()->after('quality_rating');
            }
            if (!Schema::hasColumn('reviews', 'communication_rating')) {
                $table->tinyInteger('communication_rating')->nullable()->after('deadline_rating');
            }
            if (!Schema::hasColumn('reviews', 'professionalism_rating')) {
                $table->tinyInteger('professionalism_rating')->nullable()->after('communication_rating');
            }
        });

        Schema::table('disputes', function (Blueprint $table) {
            if (!Schema::hasColumn('disputes', 'category')) {
                $table->string('category')->nullable()->after('opened_by');
            }
            if (!Schema::hasColumn('disputes', 'attachments')) {
                $table->json('attachments')->nullable()->after('reason');
            }
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $cols = ['gitlab_url', 'behance_url', 'dribbble_url', 'education', 'experiences', 'languages', 'certifications'];
            foreach ($cols as $col) {
                if (Schema::hasColumn('users', $col)) {
                    $table->dropColumn($col);
                }
            }
        });

        Schema::table('mission_applications', function (Blueprint $table) {
            if (Schema::hasColumn('mission_applications', 'estimated_days')) {
                $table->dropColumn('estimated_days');
            }
        });

        Schema::table('reviews', function (Blueprint $table) {
            $cols = ['quality_rating', 'deadline_rating', 'communication_rating', 'professionalism_rating'];
            foreach ($cols as $col) {
                if (Schema::hasColumn('reviews', $col)) {
                    $table->dropColumn($col);
                }
            }
        });

        Schema::table('disputes', function (Blueprint $table) {
            if (Schema::hasColumn('disputes', 'category')) {
                $table->dropColumn('category');
            }
            if (Schema::hasColumn('disputes', 'attachments')) {
                $table->dropColumn('attachments');
            }
        });
    }
};
