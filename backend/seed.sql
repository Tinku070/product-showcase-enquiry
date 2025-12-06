DELETE FROM products;
DELETE FROM enquiries;

INSERT INTO products (name, category, short_description, long_description, price, image_url)
VALUES
-- 1. Wireless Headphones
('Wireless Headphones', 'Electronics',
 'Noise-cancelling Bluetooth headphones.',
 'Premium wireless headphones with active noise cancellation, long battery life, and lightweight design.',
 149.99,
 'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?q=80&w=2526&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'),

-- 2. Smart Watch Pro
('Smart Watch Pro', 'Wearables',
 'Advanced smartwatch with health tracking.',
 'Features heart-rate monitoring, sleep tracking, GPS, AMOLED screen, and 7-day battery life.',
 199.99,
 'https://images.unsplash.com/photo-1705495140141-d955bab1ebf0?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFNtYXJ0JTIwV2F0Y2glMjBQcm98ZW58MHx8MHx8fDA%3D'),

-- 3. Wooden Study Desk
('Wooden Study Desk', 'Furniture',
 'Compact and modern study desk.',
 'A minimalist wooden desk with matte finish, perfect for home offices, students, and creators.',
 249.00,
 'https://images.unsplash.com/photo-1646775814663-95874b77fd4f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8V29vZGVuJTIwU3R1ZHklMjBEZXNrfGVufDB8fDB8fHww'),

-- 4. Gaming Keyboard RGB
('Gaming Keyboard RGB', 'Electronics',
 'Mechanical RGB gaming keyboard.',
 'Red-switch mechanical keyboard with customizable RGB lighting, anti-ghosting keys, and durable build.',
 89.50,
 'https://media.istockphoto.com/id/1319228231/photo/black-computer-keyboard-with-rgb-color-isolated-on-black-with-clipping-path.webp?a=1&b=1&s=612x612&w=0&k=20&c=YMzLVq_T_xSequzbB3F9uFPFYCVNe2mFZxO0D889lM8='),

-- 5. Running Shoes X1
('Running Shoes X1', 'Sports',
 'Lightweight running shoes.',
 'Breathable mesh running shoes designed for comfort, speed, and durability on daily runs.',
 79.99,
 'https://images.unsplash.com/photo-1586348052423-035b02a15fd8?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFJ1bm5pbmclMjBTaG9lcyUyMFgxfGVufDB8fDB8fHww'),

-- 6. Stainless Steel Water Bottle
('Stainless Steel Water Bottle', 'Accessories',
 'Insulated hot & cold bottle.',
 'Double-layered stainless steel bottle keeps liquids hot or cold for 12–24 hours.',
 24.99,
 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3RhaW5sZXNzJTIwU3RlZWwlMjBXYXRlciUyMEJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D');
