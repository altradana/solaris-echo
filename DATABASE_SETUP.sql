-- ============================================================
-- SOLARIS ECHO - SUPABASE DATABASE SETUP
-- Run these SQL queries in your Supabase SQL Editor
-- ============================================================

-- ============================================================
-- 1. DESTINATIONS TABLE
-- ============================================================
CREATE TABLE destinations (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  image_url TEXT,
  description TEXT,
  tours_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample destinations
INSERT INTO destinations (name, region, image_url, description, tours_count) VALUES
('Badung Beach Paradise', 'Badung', 'https://images.unsplash.com/photo-1537225228614-b19c00b7cdc9?w=500&h=500&fit=crop', 'Experience the vibrant beach culture of Badung with pristine sandy shores, water sports, and beachfront restaurants.', 8),
('Ubud Arts & Culture', 'Gianyar', 'https://images.unsplash.com/photo-1520763185298-1b434c919abe?w=500&h=500&fit=crop', 'Immerse yourself in Balinese art, traditional crafts, and authentic cultural experiences in the heart of Bali.', 2),
('Jatiluwih Rice Terraces', 'Tabanan', 'https://images.unsplash.com/photo-1495365200640-5fb95b608b91?w=500&h=500&fit=crop', 'Witness the breathtaking UNESCO-listed rice terraces and peaceful countryside villages of Tabanan.', 5),
('Klungkung Heritage', 'Klungkung', 'https://images.unsplash.com/photo-1551786603-629629d9a231?w=500&h=500&fit=crop', 'Discover ancient temples and historical sites that tell the story of Bali''s royal heritage.', 5),
('Mount Batur Adventure', 'Bangli', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop', 'Hike to the summit of Mount Batur for sunrise views and volcanic landscapes.', 7),
('Medewi Beach Surf', 'Jembrana', 'https://images.unsplash.com/photo-1517502884422-41eaf2c3e5c7?w=500&h=500&fit=crop', 'Catch waves at Bali''s legendary surf breaks with pristine beaches and laid-back coastal vibes.', 7),
('Karangasem Coastal', 'Karangasem', 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&h=500&fit=crop', 'Explore dramatic coastal cliffs, traditional fishing villages, and authentic island life.', 7),
('Buleleng North Coast', 'Buleleng', 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=500&h=500&fit=crop', 'Discover the rugged beauty of Bali''s north coast with hidden beaches and untouched nature.', 7),
('Denpasar City Tour', 'Denpasar', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=500&fit=crop', 'Experience Bali''s capital city with bustling markets, temples, and modern attractions.', 7),
('Nusa Penida Explorer', 'Nusa Penida', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop', 'Adventure to the dramatic cliffs and secluded islands off Bali''s coast.', 7);

-- ============================================================
-- 2. TOURS TABLE
-- ============================================================
CREATE TABLE tours (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  destination_id BIGINT REFERENCES destinations(id),
  image_url TEXT,
  price DECIMAL(10, 2),
  duration TEXT,
  description TEXT,
  amenities TEXT[],
  difficulty_level TEXT,
  group_size TEXT,
  includes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample tours
INSERT INTO tours (title, destination_id, image_url, price, duration, description, amenities, difficulty_level, group_size, includes) VALUES
('Jatiluwih Rice Terraces Adventure', 1, 'https://images.unsplash.com/photo-1495365200640-5fb95b608b91?w=500&h=500&fit=crop', 550.00, '8 Days Tour', 'Explore the UNESCO World Heritage rice terraces with guided hikes and local village visits.', ARRAY['Breakfast', 'Lunch', 'Hotel', 'Guide'], 'Moderate', '4-8 people', 'Meals, Accommodation, Transport'),
('Seminyak Beach Escape', 1, 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=500&fit=crop', 550.00, '10 Days Tour', 'Relax at Bali''s most popular beach destination with water sports and vibrant nightlife.', ARRAY['Breakfast', 'Water Sports', 'Beach Club Access', 'Spa'], 'Easy', '2-6 people', 'Meals, Accommodation, Activities'),
('Ubud Art Market & Culture', 2, 'https://images.unsplash.com/photo-1520763185298-1b434c919abe?w=500&h=500&fit=crop', 550.00, '7 Days Tour', 'Discover traditional Balinese art, visit local galleries, and learn traditional crafts.', ARRAY['Art Workshops', 'Gallery Tours', 'Local Meals', 'Cultural Guide'], 'Easy', '2-10 people', 'Workshops, Meals, Guide'),
('Kelingking Beach Adventure', 9, 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=500&fit=crop', 550.00, '8 Days Tour', 'Hike to the stunning Kelingking Beach and explore Nusa Penida''s dramatic landscapes.', ARRAY['Hiking Equipment', 'Meals', 'Photography Guide', 'Snorkeling'], 'Challenging', '4-8 people', 'Meals, Accommodation, Equipment'),
('Mount Batur Sunrise Trek', 5, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop', 550.00, '10 Days Tour', 'Wake up early to climb Mount Batur and witness a spectacular sunrise from the summit.', ARRAY['Early Morning Trek', 'Breakfast', 'Photography Spot', 'Experienced Guide'], 'Moderate', '4-12 people', 'Meals, Guide, Transport'),
('Medewi Beach Surf Getaway', 6, 'https://images.unsplash.com/photo-1517502884422-41eaf2c3e5c7?w=500&h=500&fit=crop', 550.00, '7 Days Tour', 'Perfect for surfers of all levels at Bali''s legendary west coast breaks.', ARRAY['Surf Lessons', 'Board Rental', 'Meals', 'Beachfront Accommodation'], 'Moderate', '2-8 people', 'Meals, Accommodation, Lessons');

-- ============================================================
-- 3. BLOG POSTS TABLE
-- ============================================================
CREATE TABLE blog_posts (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  image_url TEXT,
  excerpt TEXT,
  content TEXT,
  author TEXT,
  author_image TEXT,
  category TEXT,
  tags TEXT[],
  published_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, image_url, excerpt, content, author, author_image, category, tags, published_at) VALUES
('Hidden Places in Bali You Shouldn''t Miss', 'hidden-places-bali', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=500&fit=crop', 'Discover secret destinations and hidden gems that most tourists never find.', 'Bali is famous for its popular beaches and temples, but there are so many hidden places waiting to be discovered. In this guide, we''ll take you to off-the-beaten-path destinations that offer authentic Balinese experiences away from the crowds. From hidden waterfalls to secluded beaches, these gems will make your trip truly unforgettable.', 'Sarah Johnson', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', 'Travel Tips', ARRAY['hidden gems', 'off-the-beaten-path', 'local experiences'], '2026-01-11T08:00:00Z'),
('Local Food Scene: A Guide to Authentic Indonesian Cuisine', 'local-food-scene', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop', 'Discover authentic Indonesian cuisine at local warungs and hidden food spots.', 'One of the best ways to experience Bali is through its incredible food. From traditional warungs serving family recipes passed down through generations to modern restaurants reinterpreting classics, Bali''s food scene is diverse and delicious. Learn about the most authentic dishes, the best local spots, and how to eat like a true Balinese.', 'Marco Rossi', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', 'Food & Dining', ARRAY['food', 'local cuisine', 'restaurants'], '2026-01-11T10:00:00Z'),
('Best Time to Visit Bali: Seasons & Weather Guide', 'best-time-visit-bali', 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=500&h=500&fit=crop', 'Learn about Bali''s seasons, weather patterns, and the best time to visit based on your interests.', 'Planning a trip to Bali? One of the most important decisions is choosing the right time to visit. Bali has distinct seasons that affect everything from weather to prices and crowd levels. Whether you''re looking for sunny beach days, quiet relaxation, or cultural experiences, this guide will help you choose the perfect time for your Bali adventure.', 'Emily Chen', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', 'Travel Planning', ARRAY['seasons', 'weather', 'travel planning'], '2026-01-11T12:00:00Z'),
('Sustainable Tourism in Bali: How to Travel Responsibly', 'sustainable-tourism-bali', 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=500&fit=crop', 'Learn how to travel responsibly and support local communities while visiting Bali.', 'As Bali becomes increasingly popular with tourists, it''s more important than ever to travel responsibly. In this article, we discuss how you can minimize your environmental impact, support local communities, and contribute to the preservation of Balinese culture. From choosing eco-friendly accommodations to supporting local businesses, every choice counts.', 'David Wilson', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop', 'Sustainability', ARRAY['eco-friendly', 'responsible tourism', 'conservation'], '2026-01-10T09:00:00Z');

-- ============================================================
-- 4. TESTIMONIALS TABLE
-- ============================================================
CREATE TABLE testimonials (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author_name TEXT NOT NULL,
  author_position TEXT,
  author_image TEXT,
  content TEXT NOT NULL,
  rating INT DEFAULT 5,
  tour_id BIGINT REFERENCES tours(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample testimonials
INSERT INTO testimonials (author_name, author_position, author_image, content, rating) VALUES
('Roger Scott', 'International Traveler', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', 'Solaris Echo helped me discover places I would have never found on my own. Everything felt authentic, well-organized, and safe. Highly recommended!', 5),
('Marco Rossi', 'Adventure Enthusiast', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop', 'Supporting local businesses through Solaris Echo felt authentic. The verified listings gave me confidence to explore off-the-beaten-path destinations.', 5),
('Thomas Gerard', 'Business Traveler', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', 'Solaris Echo helped me discover the real Bali away from crowded tourist spots. Best travel experience ever!', 5),
('Steven Lars', 'Culture Explorer', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', 'The personalized recommendations were spot-on. No ads, just genuine insights from people who truly know Bali. Love it!', 5),
('Anna Mueller', 'Digital Nomad', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop', 'As someone working remotely in Bali, finding authentic experiences and good local spots was challenging. Solaris Echo made it so easy. Fantastic community!', 5),
('James Chen', 'Photographer', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop', 'The photography locations recommended through Solaris Echo were incredible. The guides knew exactly where to capture the best moments.', 5);

-- ============================================================
-- 5. CONTACT SUBMISSIONS TABLE (Optional)
-- ============================================================
CREATE TABLE contact_submissions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  phone TEXT,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================
-- 6. SET UP ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Enable read access for all users" ON destinations
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON tours
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON blog_posts
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON testimonials
  FOR SELECT USING (true);

-- Allow anyone to insert contact submissions
CREATE POLICY "Enable insert for anonymous users" ON contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read access for admin" ON contact_submissions
  FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================
-- 7. CREATE INDEXES FOR PERFORMANCE
-- ============================================================

CREATE INDEX idx_tours_destination ON tours(destination_id);
CREATE INDEX idx_testimonials_tour ON testimonials(tour_id);
CREATE INDEX idx_blog_posts_published ON blog_posts(published_at);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_contact_status ON contact_submissions(status);

-- ============================================================
-- SETUP COMPLETE!
-- ============================================================
-- Your database is now ready with:
-- ✅ 10 sample destinations
-- ✅ 6 sample tours
-- ✅ 4 sample blog posts
-- ✅ 6 sample testimonials
-- ✅ Contact submission form table
-- ✅ Row-level security enabled
-- ✅ Indexes for performance

-- Next steps:
-- 1. Update your API credentials in js/supabase-client.js
-- 2. Add Supabase library to index.html
-- 3. Convert static content to dynamic loading
