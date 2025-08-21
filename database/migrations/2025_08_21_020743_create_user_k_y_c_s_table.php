<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('user_k_y_c_s', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('real_name')->nullable(); // Optional field for the user's real name
            $table->string('dob')->nullable(); // Optional field for the user's date of birth
            $table->string('gender')->nullable(); // Optional field for the user's gender
            $table->string('marital_status')->nullable(); // Optional field for the user's marital status
            $table->string('occupation')->nullable(); // Optional field for the user's occupation

            $table->string('father_name')->nullable(); // Optional field for the father or husband name
            $table->string('grandfather_name')->nullable(); // Optional field for the grandfather or father in law's name

            $table->string('document_number')->unique()->nullable(); // Unique identifier for the document
            $table->string('document_type')->nullable(); // e.g., passport, driver's license
            $table->string('document_photo')->nullable(); // Optional field for the document photo
            $table->string('selfie_photo')->nullable(); // Optional field for the selfie photo

            $table->string('document_issue_date')->nullable(); // Optional field for the document issue date
            $table->string('document_issued_district')->nullable(); // Optional field for the document expiry date

            $table->json('permanent_address')->nullable(); // Optional field for the user's address
            $table->json('temporary_address')->nullable(); // Optional field for the user's temporary address

            $table->json('extra_info')->nullable(); // Optional field for any extra information

            $table->enum('status', ['pending', 'rejected', 'verified'])->default('pending');

            $table->foreignId('verified_by')->nullable()->constrained('users')->onDelete('set null');
            $table->string('verified_by_name')->nullable();
            $table->timestamp('verified_at')->nullable(); // Timestamp of when the KYC was verified
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_k_y_c_s');
    }
};
