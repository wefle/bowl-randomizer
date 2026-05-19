CREATE TYPE ingredient_category AS ENUM (
    'carbs',
    'protein',
    'fats',
    'fiber',
    'sauce',
    'topping'
);

CREATE TABLE IF NOT EXISTS ingredients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    category ingredient_category NOT NULL,
    calories DECIMAL(10,2) NOT NULL,
    carbs_g DECIMAL(10,2) NOT NULL,
    protein_g DECIMAL(10,2) NOT NULL,
    fats_g DECIMAL(10,2) NOT NULL,
    fiber_g DECIMAL(10,2) NOT NULL,
    is_vegan BOOLEAN DEFAULT TRUE,
    is_vegetarian BOOLEAN DEFAULT TRUE,
    is_expensive BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ingredients_category ON ingredients(category);
CREATE INDEX idx_ingredients_vegan ON ingredients(is_vegan);