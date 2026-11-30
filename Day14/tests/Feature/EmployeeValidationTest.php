<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\Employee;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EmployeeValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_employee_can_be_created_with_valid_data(): void
    {
        $department = Department::factory()->create();

        $response = $this->postJson('/api/employees', [
            'name' => 'Rahul Sharma',
            'email' => 'rahul.test@example.com',
            'designation' => 'Developer',
            'department_id' => $department->id,
        ]);

        $response->assertCreated()
            ->assertJsonPath('name', 'Rahul Sharma')
            ->assertJsonPath('department.id', $department->id);

        $this->assertDatabaseHas('employees', [
            'email' => 'rahul.test@example.com',
        ]);
    }

    public function test_employee_creation_fails_with_invalid_data(): void
    {
        $response = $this->postJson('/api/employees', [
            'name' => '',
            'email' => 'invalid-email',
            'designation' => '',
            'department_id' => 999,
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors([
                'name',
                'email',
                'designation',
                'department_id',
            ]);
    }

    public function test_duplicate_employee_email_is_rejected(): void
    {
        Employee::factory()->create([
            'email' => 'duplicate@example.com',
        ]);

        $department = Department::factory()->create();

        $response = $this->postJson('/api/employees', [
            'name' => 'Test Employee',
            'email' => 'duplicate@example.com',
            'designation' => 'Tester',
            'department_id' => $department->id,
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors('email');
    }

    public function test_employee_list_is_paginated(): void
    {
        Employee::factory(7)->create();

        $response = $this->getJson('/api/employees');

        $response->assertOk()
            ->assertJsonPath('per_page', 5)
            ->assertJsonPath('total', 7);
    }
}
