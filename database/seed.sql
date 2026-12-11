-- ============================================================
-- FUKREY MEN'S WEAR - Initial Seed Data for Supabase
-- ============================================================

INSERT INTO public.categories (name, slug, description, image_url, display_order) VALUES
('Shirts', 'shirts', 'Crisp cotton, linen, and tailored casual shirts', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80', 1),
('T-Shirts', 't-shirts', 'Oversized, polo, and everyday heavyweight tees', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80', 2),
('Jeans', 'jeans', 'Slim, tapered, and straight-fit stretch denim', 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80', 3),
('Trousers', 'trousers', 'Tailored chinos, pleated & ankle-fit trousers', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80', 4),
('Casual Wear', 'casual-wear', 'Relaxed co-ords, overshirts, and weekend staples', 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80', 5),
('Formal Wear', 'formal-wear', 'Structured blazers, dress shirts, and tailored suits', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80', 6),
('Shoes', 'shoes', 'Leather derbies, loafers, and Chelsea boots', 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80', 7),
('Sneakers', 'sneakers', 'Chunky street runners and minimalist court kicks', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80', 8),
('Sandals', 'sandals', 'Comfort-cushioned leather slides and ethnic sandals', 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80', 9),
('Jackets & Hoodies', 'jackets-hoodies', 'Bomber jackets, denim layers, and fleece hoodies', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80', 10),
('Accessories', 'accessories', 'Full-grain belts, wallets, and minimalist watches', 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80', 11)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.coupons (coupon_code, discount_type, discount_value, minimum_order_value, maximum_discount, expiry_date) VALUES
('FUKREY10', 'percentage', 10, 999, 500, '2027-12-31 23:59:59+00'),
('BIJAPUR200', 'fixed', 200, 1499, 200, '2027-12-31 23:59:59+00')
ON CONFLICT (coupon_code) DO NOTHING;

INSERT INTO public.banners (title, subtitle, cta_text, image_url, target_url, display_order) VALUES
('WINTER-SPRING EDIT ''26', 'Sharp Tailoring. Streetwear Edge. Delivered Across Bijapur & India.', 'SHOP COLLECTION', 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1600&q=80', '/products', 1),
('THE FOOTWEAR DROP', 'Handcrafted Leather Derbies & Monochrome Court Sneakers.', 'EXPLORE SHOES', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80', '/products?category=sneakers', 2);
