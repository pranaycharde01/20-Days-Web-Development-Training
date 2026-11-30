<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class DepartmentFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->word() . ' Department ' . fake()->unique()->numberBetween(1, 1000000),
            'location' => fake()->city(),
        ];
    }
}
