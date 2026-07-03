CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  images JSONB,
  image_url TEXT,
  stock_quantity INTEGER DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed sample products
INSERT INTO products (name, description, price, category, sku, stock_quantity) VALUES
('Cartable École Primaire - Rose', 'Cartable ergonomique pour enfants 6-10 ans, fermetures résistantes', 18500, 'Primaire', 'SKU-001', 42),
('Sac à Dos Trolley Voyage', 'Trolley avec roues 360°, idéal pour voyages enfants', 32000, 'Bagages & Trolleys', 'SKU-002', 28),
('Cartable Maternelle - Bleu', 'Petit cartable adapté pour enfants 2-5 ans', 12000, 'Maternelle', 'SKU-003', 67),
('Sac de Sport Collège', 'Grand sac de sport pour collégiens, matière résistante', 22500, 'Collège', 'SKU-004', 35)
ON CONFLICT (sku) DO NOTHING;
