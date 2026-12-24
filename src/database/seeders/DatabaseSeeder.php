<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ProductCategory;
use App\Models\Product;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Baseball Caps', 'slug' => 'baseball-caps'],
            ['name' => 'Bucket Hats', 'slug' => 'bucket-hats'],
            ['name' => 'Snapback & Trucker', 'slug' => 'snapback-trucker'],
            ['name' => 'Beanies', 'slug' => 'beanies'],
        ];

        foreach ($categories as $category) {
            ProductCategory::firstOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
