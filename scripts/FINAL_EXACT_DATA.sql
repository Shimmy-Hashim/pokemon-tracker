-- FINAL EXACT DATA INSERTION
-- This matches EXACTLY with the original INITIAL_DATA

-- Clear existing data first
DELETE FROM public.current_items;
DELETE FROM public.sold_items;
DELETE FROM public.grading_items;

-- Insert current items - EXACT COPY from INITIAL_DATA
INSERT INTO public.current_items (item_type, name, grading_company, grade, date_purchased, purchase_price, market_price_when_bought, current_market_value, remarks)
VALUES 
  ('slab', 'Rayquaza GX', 'PSA', '10', '2022-01-01', 0, 50, 90, 'Gift'),
  ('slab', 'Nobunaga Rayquaza', 'PSA', '10', '2025-07-05', 175, 249, 650, 'Bought with profits from ETBs.'),
  ('slab', 'Starly', 'PSA', '10', '2025-05-24', 34, 38, 49, ''),
  ('slab', 'Pikachu Dream League', 'PSA', '10', '2025-07-15', 33, 210, 380, 'Graded'),
  ('slab', 'VSTAR Universe GOD Set', 'PSA', '10', '2025-03-15', 700, 700, 795, 'Sequantial, Bought with profits from Sold Shiny Rayquaza GX'),
  ('slab', 'Shiny Start V Zard VMAX', 'PSA', '10', '2025-09-05', 200, 200, 390, 'Bought with profits from ETBs.'),
  ('slab', 'Shiny Start V Zard VMAX', 'PSA', '10', '2025-09-05', 200, 200, 390, 'Bought with profits from ETBs and RAW Rayquaza GX.'),
  ('slab', 'Glaceon ex SAR', 'PSA', '10', '2025-07-06', 112, 120, 124, ''),
  ('slab', 'Umbreon ex SAR', 'PSA', '10', '2025-06-28', 520, 530, 620, 'FB Auction, Using cash from selling slabs'),
  ('slab', 'Alakazam ex SAR', 'PSA', '10', '2025-06-28', 78, 92, 140, 'GXS Cashback $4, original price was $82, Using cash from selling slabs'),
  ('slab', 'Iono''s Wattrel', 'PSA', '9', '2025-07-19', 59, 25, 15, 'Oripa'),
  ('slab', 'Zapdos Holo', 'PSA', '10', '2025-07-23', 45, 25, 15, 'Oripa'),
  ('slab', 'Spritomb Baby Shiny', 'PSA', '10', '2025-07-28', 30, 38, 30, ''),
  ('slab', 'Applin Master Ball Reverse', 'PSA', '10', '2025-07-30', 26, 25, 25, ''),
  ('slab', 'Regigigas VStar', 'PSA', '10', '2025-07-30', 55, 63, 65, ''),
  ('slab', 'Regigigas VStar', 'PSA', '10', '2025-07-31', 55, 63, 65, ''),
  ('slab', 'Magikarp AR', 'PSA', '10', '2025-08-02', 175, 200, 275, '$100 Bday Ang Bao'),
  ('slab', 'Mystery Slab', 'PSA', '10', '2025-08-07', 55, 30, 25, ''),
  ('slab', 'Mystery Slab', 'PSA', '10', '2025-08-08', 55, 30, 25, ''),
  ('slab', 'Mystery Slab', 'PSA', '10', '2025-08-09', 55, 30, 25, ''),
  ('slab', 'Mystery Slab', 'PSA', '10', '2025-08-10', 55, 0, 0, ''),
  ('slab', 'Budew Master Ball', 'PSA', '9', '2025-08-10', 9, 10, 10, ''),
  ('slab', 'Riolu Master Ball', 'PSA', '9', '2025-08-11', 9, 10, 10, ''),
  ('slab', 'M Rayquaza 25th Anniversary', 'PSA', '10', '2025-08-11', 210, 210, 275, '$130 Angbao'),
  ('slab', 'Poilwhirl AR', 'PSA', '10', '2025-08-25', 50, 50, 58, ''),
  ('slab', 'Gardevoir AR', 'PSA', '10', '2025-08-25', 70, 90, 80, ''),
  ('slab', 'Gastly AR', 'PSA', '10', '2025-08-25', 60, 63, 105, ''),
  ('slab', 'Magnezone AR', 'PSA', '10', '2025-08-26', 48, 38, 55, ''),
  ('slab', 'Snom AR', 'PSA', '10', '2025-08-26', 35, 35, 58, ''),
  ('slab', 'Spheal AR', 'PSA', '10', '2025-09-01', 50, 50, 58, ''),
  ('slab', 'Raichu AR', 'PSA', '10', '2025-09-01', 57, 57, 81, ''),
  ('slab', 'Lycanroc AR', 'PSA', '10', '2025-09-01', 6.75, 40, 55, ''),
  ('slab', 'Kanto Trio SVG Starter Set', 'PSA', '10', '2025-09-06', 440, 440, 520, ''),
  ('slab', 'Furret AR', 'PSA', '10', '2025-09-07', 45, 45, 58, ''),
  ('slab', 'Simisear AR', 'PSA', '10', '2025-09-07', 85, 80, 100, '');

-- Insert sold items - EXACT COPY from INITIAL_SOLD_DATA
INSERT INTO public.sold_items (item_type, name, grading_company, grade, date_purchased, market_price_when_bought, date_sold, sold_price, remarks, purchase_price)
VALUES 
  ('slab', 'Shiny Rayquaza GX', 'PSA', '10', '2022-01-14', 170, '2022-03-14', 260, 'Bought during NS', 170),
  ('slab', 'Pichu Neo Destiny', 'PSA', '9', '2023-01-07', 50, '2023-03-07', 45, 'Random PSA slab from vending machine.', 50),
  ('slab', 'Pikachu Dream League', 'PSA', '10', '2025-03-14', 200, '2025-05-14', 210, 'Trade with Twlight and Sliver Tempest ETB + $30', 190),
  ('slab', 'Groudon AR', 'PSA', '10', '2025-05-16', 60, '2025-06-16', 65, '', 58),
  ('slab', 'Groudon AR', 'PSA', '10', '2025-05-17', 60, '2025-06-17', 65, '', 58),
  ('slab', 'Groudon AR', 'PSA', '10', '2025-05-17', 60, '2025-06-17', 65, '', 58),
  ('slab', 'Seq Glaceon and Leafeon VSTAR Set', 'PSA', '10', '2025-05-26', 180, '2025-06-26', 180, 'Sequential, Higher than market (I think) ...but cheapest in SG at the time of buying', 165),
  ('slab', 'Vaporeon ex SAR', 'PSA', '10', '2025-05-13', 120, '2025-06-13', 120, '', 118);

-- Insert grading items - EXACT COPY from INITIAL_GRADING_DATA
INSERT INTO public.grading_items (name, grading_company, date_sent, grading_cost, grade, remarks)
VALUES 
  ('Pikachu Dream League', 'PSA', '2025-03-31', 33, '10', 'April TCG Bulk 29'),
  ('Piplup H1st Ed Shiny Collection', 'PSA', '2025-07-13', 33, NULL, 'July 25 PSA (JP) TCG Collector 7'),
  ('TG R&Z', 'PSA', '2025-07-13', 33, NULL, 'July 25 PSA (JP) TCG Collector 7'),
  ('TG Birds', 'PSA', '2025-07-13', 33, NULL, 'July 25 PSA (JP) TCG Collector 7'),
  ('TG S&L', 'PSA', '2025-07-13', 33, NULL, 'July 25 PSA (JP) TCG Collector 7'),
  ('TG ADP', 'PSA', '2025-07-13', 33, NULL, 'July 25 PSA (JP) TCG Collector 7'),
  ('Mallow & Lana', 'PSA', '2025-08-10', 33, NULL, ''),
  ('Pikachu 25th Anniversary', 'PSA', '2025-08-11', 33, NULL, ''),
  ('Lugia 25th Anniversary', 'PSA', '2025-08-12', 33, NULL, ''),
  ('Groudon 25th Anniversary RF', 'PSA', '2025-08-13', 33, NULL, '');
