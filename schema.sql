-- PostgreSQL production schema; demo UI uses deterministic in-memory seed data.
CREATE TABLE restaurants (id text PRIMARY KEY, name text NOT NULL, type text NOT NULL, latitude numeric NOT NULL, longitude numeric NOT NULL, address text, operating_hours text, food_preferences text[], historical_surplus int, average_daily_orders int, reliability_score numeric, active boolean DEFAULT true);
CREATE TABLE ngos (id text PRIMARY KEY, name text NOT NULL, latitude numeric NOT NULL, longitude numeric NOT NULL, service_radius_km numeric, daily_capacity_meals int, current_capacity_meals int, accepted_food_types text[], accepted_dietary_types text[], operating_hours text, vehicle_available boolean, reliability_score numeric, active boolean DEFAULT true);
CREATE TABLE vehicles (id text PRIMARY KEY, ngo_id text REFERENCES ngos(id), capacity_meals int NOT NULL, current_latitude numeric, current_longitude numeric, available_at timestamptz, status text NOT NULL);
CREATE TABLE surplus_events (id text PRIMARY KEY, restaurant_id text REFERENCES restaurants(id), created_at timestamptz, available_at timestamptz, quantity_meals int, food_weight_kg numeric, food_type text, dietary_type text, expiry_at timestamptz, confidence numeric, status text);
CREATE TABLE assignments (id text PRIMARY KEY, surplus_event_id text REFERENCES surplus_events(id), ngo_id text REFERENCES ngos(id), vehicle_id text REFERENCES vehicles(id), status text, score numeric);
CREATE TABLE recovery_hubs (id text PRIMARY KEY, latitude numeric, longitude numeric, capacity_meals int);
CREATE INDEX active_surplus_expiry ON surplus_events(status, expiry_at);
CREATE INDEX restaurant_coordinates ON restaurants(latitude, longitude);
CREATE INDEX ngo_coordinates ON ngos(latitude, longitude);
