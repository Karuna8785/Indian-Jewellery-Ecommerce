-- JewelKart Seed Data for MySQL
USE jewelkart;

INSERT IGNORE INTO categories (name, slug, description, display_order) VALUES
('Gold Jewellery', 'gold-jewellery', '22K BIS Hallmarked heritage and contemporary gold ornaments', 1),
('Silver Jewellery', 'silver-jewellery', '925 Sterling silver and oxidised artisanal craftsmanship', 2),
('Diamond Jewellery', 'diamond-jewellery', 'IGI certified solitaire and studded diamond pieces', 3),
('Bridal Jewellery', 'bridal-jewellery', 'Royal Kundan, Polki, and Jadau sets for wedding ceremonies', 4),
('Earrings', 'earrings', 'Jhumkas, chandbalis, studs, and temple drop earrings', 5),
('Necklaces', 'necklaces', 'Chokers, rani haars, mangalsutras, and pendant sets', 6),
('Bangles', 'bangles', 'Traditional kadas, gold bangles, and meenakari kangan', 7),
('Rings', 'rings', 'Engagement solitaires, cocktail rings, and heritage bands', 8);

INSERT IGNORE INTO coupons (code, discount_percent, flat_discount, min_order_amount, is_active) VALUES
('FESTIVE10', 10.00, 0.00, 5000.00, TRUE),
('BRIDAL15', 15.00, 0.00, 25000.00, TRUE),
('WELCOME500', 0.00, 500.00, 2000.00, TRUE);
